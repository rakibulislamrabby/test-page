#!/usr/bin/env node
// Build a Markdown security report for the PR comment from scanner artifacts.
// Gate policy (merge block) lives in the workflow jobs; this script only reports.
// Exit 0 always unless input is unreadable in a fatal way.

import { existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MARKER = '<!-- athena-security-report -->';
const reportsDir = process.argv[2] || 'reports';
const outFile = process.argv[3] || 'pr-security-report.md';
const maxDetailsChars = 48_000;

function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

function loadJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return null;
  }
}

// Return a cleaned deep copy for publishing: drop raw secret material
// (trivy Secrets[].Match/Secret, gitleaks Match) and opengrep extra.lines
// (source snippets) so neither the PR comment nor any artifact carries them.
// Counting above uses the original doc; only the published copy is sanitized.
function sanitizeForPublish(value) {
  if (Array.isArray(value)) return value.map(sanitizeForPublish);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === 'Match' || k === 'Secret' || k === 'lines') continue;
      out[k] = sanitizeForPublish(v);
    }
    return out;
  }
  return value;
}

function severityRank(s) {
  const u = String(s || '').toUpperCase();
  if (u === 'CRITICAL') return 4;
  if (u === 'HIGH') return 3;
  if (u === 'MEDIUM') return 2;
  if (u === 'LOW') return 1;
  if (u === 'ERROR') return 4;
  if (u === 'WARNING' || u === 'WARN') return 2;
  if (u === 'INFO') return 1;
  return 0;
}

function countTrivy(doc) {
  const counts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0, UNKNOWN: 0 };
  const blockers = [];
  for (const result of doc?.Results || []) {
    for (const v of result.Vulnerabilities || []) {
      const sev = String(v.Severity || 'UNKNOWN').toUpperCase();
      counts[sev] = (counts[sev] || 0) + 1;
      if (sev === 'HIGH' || sev === 'CRITICAL') {
        blockers.push({
          kind: 'vuln',
          severity: sev,
          id: v.VulnerabilityID || '',
          pkg: v.PkgName || '',
          title: (v.Title || v.Description || '').slice(0, 120),
          target: result.Target || '',
        });
      }
    }
    for (const m of result.Misconfigurations || []) {
      const sev = String(m.Severity || 'UNKNOWN').toUpperCase();
      counts[sev] = (counts[sev] || 0) + 1;
      if (sev === 'HIGH' || sev === 'CRITICAL') {
        blockers.push({
          kind: 'misconfig',
          severity: sev,
          id: m.ID || m.AVDID || '',
          pkg: m.Type || '',
          title: (m.Title || m.Message || '').slice(0, 120),
          target: result.Target || '',
        });
      }
    }
    for (const s of result.Secrets || []) {
      const sev = String(s.Severity || 'UNKNOWN').toUpperCase();
      counts[sev] = (counts[sev] || 0) + 1;
      blockers.push({
        kind: 'secret',
        severity: sev || 'HIGH',
        id: s.RuleID || '',
        pkg: '',
        title: (s.Title || 'secret').slice(0, 120),
        target: result.Target || '',
      });
    }
  }
  return { counts, blockers };
}

function countOpenGrep(doc) {
  const counts = { ERROR: 0, WARNING: 0, INFO: 0, OTHER: 0 };
  const blockers = [];
  const results = Array.isArray(doc) ? doc : doc?.results || doc?.Findings || [];
  for (const r of results || []) {
    const sev = String(r.extra?.severity || r.severity || r.Severity || 'OTHER').toUpperCase();
    if (counts[sev] !== undefined) counts[sev] += 1;
    else counts.OTHER += 1;
    if (sev === 'ERROR' || sev === 'CRITICAL' || sev === 'HIGH') {
      blockers.push({
        kind: 'sast',
        severity: sev,
        id: r.check_id || r.rule_id || '',
        pkg: r.path || '',
        title: (r.extra?.message || r.message || '').slice(0, 120),
        target: r.path || '',
      });
    }
  }
  return { counts, blockers };
}

const files = walk(reportsDir);
const sections = [];
const allBlockers = [];
let gateHint = 'PASS';

const jobResults = process.env.JOB_RESULTS_JSON
  ? JSON.parse(process.env.JOB_RESULTS_JSON)
  : {};

sections.push(`${MARKER}`);
sections.push(`## Security report`);
sections.push('');
sections.push(`Merge policy: **HIGH/CRITICAL** findings (and any secret) block merge via \`security-gate\`.`);
sections.push('');

if (Object.keys(jobResults).length) {
  sections.push(`### Job status`);
  sections.push('| Job | Result |');
  sections.push('| --- | --- |');
  for (const [job, result] of Object.entries(jobResults)) {
    sections.push(`| \`${job}\` | ${result} |`);
    if (result !== 'success') gateHint = 'BLOCK';
  }
  sections.push('');
}

for (const file of files.sort()) {
  const base = file.split('/').pop();
  if (!base.endsWith('.json')) continue;
  const raw = readFileSync(file, 'utf8');
  const doc = loadJson(file);
  sections.push(`### \`${base}\``);
  if (!doc) {
    sections.push('_Could not parse JSON._');
    sections.push('');
    continue;
  }

  if (base.includes('trivy') || base.includes('gitleaks')) {
    if (base.includes('gitleaks')) {
      const findings = Array.isArray(doc) ? doc : doc?.findings || [];
      sections.push(`Findings: **${findings.length}** (any secret blocks merge)`);
      if (findings.length) {
        gateHint = 'BLOCK';
        for (const f of findings.slice(0, 20)) {
          allBlockers.push({
            kind: 'secret',
            severity: 'HIGH',
            id: f.RuleID || f.Description || 'gitleaks',
            pkg: '',
            title: (f.Description || f.Match || 'secret').toString().slice(0, 120),
            target: f.File || '',
          });
        }
      }
    } else {
      const { counts, blockers } = countTrivy(doc);
      sections.push(
        `CRITICAL=${counts.CRITICAL || 0} HIGH=${counts.HIGH || 0} MEDIUM=${counts.MEDIUM || 0} LOW=${counts.LOW || 0}`,
      );
      if ((counts.CRITICAL || 0) + (counts.HIGH || 0) > 0) gateHint = 'BLOCK';
      allBlockers.push(...blockers);
    }
  } else if (base.includes('opengrep')) {
    const { counts, blockers } = countOpenGrep(doc);
    sections.push(`ERROR=${counts.ERROR} WARNING=${counts.WARNING} INFO=${counts.INFO}`);
    if (counts.ERROR > 0) gateHint = 'BLOCK';
    allBlockers.push(...blockers);
  } else if (base.includes('license')) {
    sections.push('_License inventory attached (policy gate is separate)._');
  } else if (base.includes('hadolint')) {
    const arr = Array.isArray(doc) ? doc : [];
    const err = arr.filter((x) => String(x.level || '').toLowerCase() === 'error').length;
    sections.push(`Hadolint findings: ${arr.length} (errors=${err})`);
  } else {
    sections.push('_Report attached._');
  }

  let body = JSON.stringify(sanitizeForPublish(doc));
  if (body.length > maxDetailsChars) {
    body = `${body.slice(0, maxDetailsChars)}\n… truncated (raw report ${raw.length} bytes); see workflow artifacts for full file.\n`;
  }
  sections.push('<details><summary>Full report JSON</summary>');
  sections.push('');
  sections.push('```json');
  sections.push(body);
  sections.push('```');
  sections.push('</details>');
  sections.push('');
}

allBlockers.sort((a, b) => severityRank(b.severity) - severityRank(a.severity));
if (allBlockers.length) {
  sections.splice(
    5,
    0,
    `### Blocking / notable findings`,
    '| Severity | Kind | ID | Target | Summary |',
    '| --- | --- | --- | --- | --- |',
    ...allBlockers.slice(0, 50).map(
      (b) =>
        `| ${b.severity} | ${b.kind} | \`${b.id}\` | \`${b.target || b.pkg}\` | ${String(b.title).replace(/\|/g, '/')} |`,
    ),
    allBlockers.length > 50 ? `_…and ${allBlockers.length - 50} more_` : '',
    '',
  );
}

sections.splice(4, 0, `**Gate hint:** ${gateHint}`, '');

writeFileSync(outFile, sections.filter((l) => l !== undefined).join('\n'));
console.log(`Wrote ${outFile} (${gateHint})`);
