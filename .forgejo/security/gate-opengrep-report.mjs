#!/usr/bin/env node
// Fail-closed gate over an OpenGrep JSON report.
// Blocks on ERROR (and CRITICAL/HIGH if present) findings.
// Usage: node gate-opengrep-report.mjs <opengrep-report.json>

import { readFileSync } from 'node:fs';

const path = process.argv[2];
if (!path) {
  console.error('Usage: node gate-opengrep-report.mjs <opengrep-report.json>');
  process.exit(2);
}

let doc;
try {
  doc = JSON.parse(readFileSync(path, 'utf8'));
} catch (err) {
  console.error(`Failed to read/parse OpenGrep report ${path}: ${err.message}`);
  process.exit(2);
}

const results = Array.isArray(doc) ? doc : doc?.results || doc?.Findings || [];
const blockers = [];

for (const r of results || []) {
  const sev = String(
    r.extra?.severity || r.severity || r.Severity || '',
  ).toUpperCase();
  if (sev === 'ERROR' || sev === 'CRITICAL' || sev === 'HIGH') {
    blockers.push(
      `${sev} ${r.check_id || r.rule_id || ''} @ ${r.path || ''}: ${r.extra?.message || r.message || ''}`.trim(),
    );
  }
}

if (blockers.length > 0) {
  console.error(`OpenGrep gate blocked (${blockers.length} finding(s)):`);
  for (const b of blockers.slice(0, 50)) console.error(`  - ${b}`);
  if (blockers.length > 50) {
    console.error(`  …and ${blockers.length - 50} more`);
  }
  process.exit(1);
}

console.log(`OpenGrep gate passed (${path})`);
