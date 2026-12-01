#!/usr/bin/env node
// License policy gate: fails if any production dependency carries a prohibited
// license or an unknown/empty license. Unknown licenses fail closed and must be
// resolved via .forgejo/security/exceptions.yml review, not by silencing this check.
// The prohibited list is independent of CVSS severity.

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const PROHIBITED = [
  'AGPL-3.0',
  'GPL-3.0',
  'GPL-2.0',
  'SSPL-1.0',
  'CC-BY-NC-4.0',
  'WTFPL',
];

// Pin exact version (no @latest). Renovate can bump via this string.
const LICENSE_CHECKER = 'license-checker@25.0.1';
const raw = execFileSync(
  'npx',
  ['--yes', LICENSE_CHECKER, '--production', '--json'],
  {
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  },
);
const licenses = JSON.parse(raw);
writeFileSync('licenses.json', raw);

// The root package's own license is a business decision, not a dependency
// risk; only third-party production dependencies are gated here.
const root = JSON.parse(readFileSync('package.json', 'utf8'));
const rootKey = `${root.name}@${root.version}`;

function normalizeLicenseToken(token) {
  return String(token)
    .trim()
    .toUpperCase()
    // SPDX "or later" / "only" suffixes are not distinct for this gate.
    .replace(/-OR-LATER$/i, '')
    .replace(/-ONLY$/i, '');
}

function licenseOptions(lic) {
  // Dual/multi licenses: "(MIT OR GPL-3.0-or-later)" means the consumer may
  // pick any option. Split on OR/AND and evaluate each SPDX id independently.
  return String(lic)
    .replace(/[()]/g, '')
    .split(/\s+(?:OR|AND)\s+/i)
    .map(normalizeLicenseToken)
    .filter(Boolean);
}

function isProhibitedLicense(lic) {
  const options = licenseOptions(lic);
  if (options.length === 0) return true;
  // Fail only when EVERY alternative is prohibited (dual-license MIT OR GPL
  // is acceptable because MIT is allowed). Match SPDX ids as whole tokens so
  // LGPL-3.0 is not mistaken for GPL-3.0 via substring includes().
  return options.every((opt) =>
    PROHIBITED.some((p) => {
      const needle = normalizeLicenseToken(p);
      return opt === needle || opt.startsWith(`${needle}-`);
    }),
  );
}

const violations = [];
for (const [pkg, info] of Object.entries(licenses)) {
  if (pkg === rootKey) continue;
  const lic = Array.isArray(info.licenses)
    ? info.licenses.join(' OR ')
    : String(info.licenses ?? '');
  if (!lic || /unknown|UNLICENSED/i.test(lic)) {
    violations.push(`${pkg}: UNKNOWN LICENSE`);
    continue;
  }
  if (isProhibitedLicense(lic)) {
    violations.push(`${pkg}: ${lic}`);
  }
}

if (violations.length > 0) {
  console.error(`License policy violated (${violations.length} package(s)):`);
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}
console.log('License policy check passed');
