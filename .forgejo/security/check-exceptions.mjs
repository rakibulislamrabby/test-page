#!/usr/bin/env node
// Fail closed when .forgejo/security/exceptions.yml has entries that lack expires
// or whose expires date is in the past (UTC calendar date).
//
// The register also owns the scanner ignore files: an entry in
// .forgejo/trivyignore or .forgejo/gitleaksignore is covered only when an
// UNEXPIRED register entry references it, either
//   - via a trailing comment on the ignore line: "<entry>  # reg:<id>", or
//   - via the entry's `files:` array listing the ignored file path
//     (for gitleaksignore the path is the commit:file:rule:line file field).
// Uncovered ignore entries fail the gate. Empty ignore files pass.

import { readFileSync, existsSync } from 'node:fs';

// Strip a trailing `# comment` that sits outside quotes.
function stripComment(line) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === "'" && !inDouble) inSingle = !inSingle;
    else if (c === '"' && !inSingle) inDouble = !inDouble;
    else if (c === '#' && !inSingle && !inDouble) return line.slice(0, i);
  }
  return line;
}

function unquote(s) {
  return s.replace(/^["']|["']$/g, '');
}

// Minimal block-style YAML parser for the register: `- id: ...` entries with
// scalar keys, `files:` as block or inline flow list, folded scalars (`>`).
function parseRegister(text) {
  const entries = [];
  let cur = null;
  let listKey = null;
  let listIndent = -1;
  let blockIndent = -1;
  for (const rawLine of text.split('\n')) {
    const line = stripComment(rawLine);
    if (!line.trim()) continue;
    const indent = line.length - line.trimStart().length;
    if (blockIndent >= 0) {
      if (indent > blockIndent) continue; // folded scalar content
      blockIndent = -1;
    }
    const item = line.match(/^\s*-\s*(.*?)\s*$/);
    if (item && cur && listKey !== null && indent > listIndent) {
      const v = unquote(item[1].trim());
      if (v) cur[listKey].push(v);
      continue;
    }
    const body = item ? item[1] : line;
    const kv = body.match(/^([^:]+):\s*(.*?)\s*$/);
    if (!kv) continue;
    const key = kv[1].trim();
    const val = kv[2];
    if (item) {
      cur = {};
      entries.push(cur);
      listKey = null;
    }
    if (!cur) continue;
    if (val === '') {
      cur[key] = [];
      listKey = key;
      listIndent = indent;
    } else if (val.startsWith('[')) {
      const inner = val.endsWith(']') ? val.slice(1, -1) : val.slice(1);
      cur[key] = inner.split(',').map((s) => unquote(s.trim())).filter(Boolean);
      listKey = null;
    } else {
      cur[key] = unquote(val);
      listKey = null;
      if (/^[>|][+-]?$/.test(val)) blockIndent = indent;
    }
  }
  return entries;
}

const text = readFileSync('.forgejo/security/exceptions.yml', 'utf8');
const entries = parseRegister(text);

if (entries.length === 0) {
  console.log('No security exceptions registered');
  process.exit(0);
}

const today = new Date().toISOString().slice(0, 10);
let bad = 0;
const active = [];
for (const e of entries) {
  const id = e.id || '(unnamed)';
  if (!e.expires) {
    console.error(`Exception ${id}: missing expires (ISO 8601 date required)`);
    bad = 1;
    continue;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.expires)) {
    console.error(`Exception ${id}: invalid expires "${e.expires}" (want YYYY-MM-DD)`);
    bad = 1;
    continue;
  }
  if (e.expires < today) {
    console.error(`Exception ${id}: expired on ${e.expires}`);
    bad = 1;
  } else {
    active.push(e);
    console.log(`Exception ${id}: active until ${e.expires}`);
  }
}

// Every ignore entry must be backed by an unexpired register record.
function checkIgnoreFile(path, extractFile) {
  if (!existsSync(path)) return;
  for (const rawLine of readFileSync(path, 'utf8').split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const body = stripComment(line).trim();
    if (!body) continue;
    const regMatch = rawLine.match(/#\s*reg:([A-Za-z0-9._-]+)/);
    const regId = regMatch ? regMatch[1] : null;
    const file = extractFile ? extractFile(body) : null;
    const covered = active.some(
      (e) =>
        (regId && e.id === regId) ||
        (file && Array.isArray(e.files) && e.files.includes(file)),
    );
    if (!covered) {
      console.error(`${path}: ignore entry not covered by an unexpired exceptions.yml record: ${body}`);
      bad = 1;
    }
  }
}

checkIgnoreFile('.forgejo/trivyignore', null);
checkIgnoreFile('.forgejo/gitleaksignore', (body) => body.split(':')[1] || null);

if (bad !== 0) {
  console.error('Expired, invalid, or uncovered security exceptions block the gate');
  process.exit(1);
}
console.log('Exceptions register OK');
