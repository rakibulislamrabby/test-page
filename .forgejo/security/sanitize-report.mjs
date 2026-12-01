#!/usr/bin/env node
// Redact raw source/secret material from scanner reports before they are
// published (PR comment bodies, workflow artifacts). The full-detail data
// may still appear in the gate step's own log output; no published file or
// comment may carry raw secret text or source lines.
//
// sanitizeForPublish(doc) returns a cleaned DEEP COPY; the input is never
// mutated (callers may still count over the original).
//   - trivy: deletes Match and Secret fields inside Results[].Secrets[]
//     entries (Severity/RuleID/Title are kept so gates still block)
//   - opengrep/semgrep: deletes extra.lines (and any lines key) so finding
//     metadata survives without source snippets
//
// CLI: node sanitize-report.mjs <in.json> <out.json>  (use "-" for stdin;
// omit out to print to stdout).

export function sanitizeForPublish(doc) {
  if (Array.isArray(doc)) return doc.map(sanitizeForPublish);
  if (doc && typeof doc === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(doc)) {
      if (k === 'Match' || k === 'Secret' || k === 'lines') continue;
      out[k] = sanitizeForPublish(v);
    }
    return out;
  }
  return doc;
}

const main = process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href;

if (main) {
  const { readFileSync, writeFileSync } = await import('node:fs');
  const [inPath, outPath] = process.argv.slice(2);
  if (!inPath) {
    console.error('Usage: node sanitize-report.mjs <in.json> [out.json]');
    process.exit(2);
  }
  const raw = inPath === '-' ? readFileSync(0, 'utf8') : readFileSync(inPath, 'utf8');
  let doc;
  try {
    doc = JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to parse ${inPath}: ${err.message}`);
    process.exit(2);
  }
  const clean = `${JSON.stringify(sanitizeForPublish(doc), null, 2)}\n`;
  if (outPath && outPath !== '-') writeFileSync(outPath, clean);
  else process.stdout.write(clean);
}
