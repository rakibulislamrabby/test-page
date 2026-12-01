#!/usr/bin/env node
// Fail-closed gate over a Trivy JSON report.
// Blocks on: any Secret; Vulnerability/Misconfiguration HIGH|CRITICAL; OS EOSL.
// Usage: node gate-trivy-report.mjs <trivy-report.json>

import { readFileSync } from 'node:fs';

const path = process.argv[2];
if (!path) {
  console.error('Usage: node gate-trivy-report.mjs <trivy-report.json>');
  process.exit(2);
}

let doc;
try {
  doc = JSON.parse(readFileSync(path, 'utf8'));
} catch (err) {
  console.error(`Failed to read/parse Trivy report ${path}: ${err.message}`);
  process.exit(2);
}

const blockers = [];

if (doc?.Metadata?.OS?.EOSL === true) {
  const family = doc.Metadata.OS.Family || 'unknown';
  const name = doc.Metadata.OS.Name || '';
  blockers.push(`EOL OS: ${family} ${name}`.trim());
}

for (const result of doc?.Results || []) {
  const target = result.Target || '';
  for (const s of result.Secrets || []) {
    blockers.push(
      `secret ${s.RuleID || ''} @ ${target}: ${s.Title || 'secret'}`.trim(),
    );
  }
  for (const v of result.Vulnerabilities || []) {
    const sev = String(v.Severity || '').toUpperCase();
    if (sev === 'HIGH' || sev === 'CRITICAL') {
      blockers.push(
        `${sev} vuln ${v.VulnerabilityID || ''} ${v.PkgName || ''} @ ${target}`.trim(),
      );
    }
  }
  for (const m of result.Misconfigurations || []) {
    const sev = String(m.Severity || '').toUpperCase();
    if (sev === 'HIGH' || sev === 'CRITICAL') {
      blockers.push(
        `${sev} misconfig ${m.ID || m.AVDID || ''} @ ${target}: ${m.Title || m.Message || ''}`.trim(),
      );
    }
  }
}

if (blockers.length > 0) {
  console.error(`Trivy gate blocked (${blockers.length} finding(s)):`);
  for (const b of blockers.slice(0, 50)) console.error(`  - ${b}`);
  if (blockers.length > 50) {
    console.error(`  …and ${blockers.length - 50} more`);
  }
  process.exit(1);
}

console.log(`Trivy gate passed (${path})`);
