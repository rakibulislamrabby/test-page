#!/usr/bin/env node

/**
 * Normalize Next.js static-export sitemap output after `next build`.
 *
 * Usage from the site repository root:
 *   node scripts/sitemap-postbuild-fix.mjs [export-directory] [output-file]
 *
 * Defaults to reading and replacing ./out/sitemap.xml. Pass an output file to
 * write a preview elsewhere. The script changes generated output only.
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const [exportDirectoryArg, outputFileArg] = process.argv.slice(2);
const exportDirectory = path.resolve(exportDirectoryArg || "out");
const inputFile = path.join(exportDirectory, "sitemap.xml");
const outputFile = path.resolve(outputFileArg || inputFile);
const MAX_URLS = 50_000;
const MAX_BYTES = 50 * 1024 * 1024;

function decodeXml(value) {
  return value.replace(
    /&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi,
    (entity, token) => {
      const key = token.toLowerCase();
      if (key === "amp") return "&";
      if (key === "lt") return "<";
      if (key === "gt") return ">";
      if (key === "quot") return '"';
      if (key === "apos") return "'";
      const codePoint = key.startsWith("#x")
        ? Number.parseInt(key.slice(2), 16)
        : Number.parseInt(key.slice(1), 10);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : entity;
    },
  );
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function attributesFromTag(tag) {
  const attributes = {};
  for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/g)) {
    attributes[match[1].toLowerCase()] = decodeXml(match[3]);
  }
  return attributes;
}

function parseSitemap(xml) {
  if (!/<urlset\b/i.test(xml)) {
    throw new Error(`Expected a sitemap <urlset> in ${inputFile}`);
  }

  const entries = [];
  for (const match of xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url\s*>/gi)) {
    const body = match[1];
    const locMatch = body.match(/<loc\b[^>]*>([\s\S]*?)<\/loc\s*>/i);
    if (!locMatch) continue;

    const alternates = [];
    for (const linkMatch of body.matchAll(/<xhtml:link\b[^>]*\/?\s*>/gi)) {
      const attrs = attributesFromTag(linkMatch[0]);
      if (attrs.rel?.toLowerCase() !== "alternate") continue;
      if (!attrs.hreflang || !attrs.href) continue;
      alternates.push({ hreflang: attrs.hreflang, href: attrs.href });
    }

    entries.push({ loc: decodeXml(locMatch[1].trim()), alternates });
  }

  if (entries.length === 0) throw new Error("No URL entries were found in the generated sitemap.");
  return entries;
}

function normalizePageUrl(value, expectedOrigin) {
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error(`URL must use HTTPS: ${value}`);
  if (expectedOrigin && url.origin !== expectedOrigin) {
    throw new Error(`URL is outside ${expectedOrigin}: ${value}`);
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new Error(`Sitemap URL must not contain credentials, a query, or a fragment: ${value}`);
  }
  url.pathname = url.pathname === "/" ? "/" : `${url.pathname.replace(/\/+$/, "")}/`;
  return url.href;
}

function pageFileForUrl(urlString) {
  const url = new URL(urlString);
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(url.pathname);
  } catch {
    throw new Error(`URL path has invalid percent encoding: ${urlString}`);
  }

  const relativePath = decodedPath.replace(/^\/+|\/+$/g, "");
  const filePath = path.resolve(exportDirectory, relativePath, "index.html");
  const relativeFilePath = path.relative(exportDirectory, filePath);
  if (relativeFilePath.startsWith("..") || path.isAbsolute(relativeFilePath)) {
    throw new Error(`URL resolves outside the export directory: ${urlString}`);
  }
  return filePath;
}

function pageMetadata(html) {
  let canonicalHref = null;
  for (const match of html.matchAll(/<link\b[^>]*>/gi)) {
    const attrs = attributesFromTag(match[0]);
    if ((attrs.rel || "").toLowerCase().split(/\s+/).includes("canonical")) {
      canonicalHref = attrs.href || null;
      break;
    }
  }

  const robotsValues = [];
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = attributesFromTag(match[0]);
    if (["robots", "googlebot"].includes((attrs.name || "").toLowerCase())) {
      robotsValues.push(attrs.content || "");
    }
  }

  const noindex = robotsValues.some((value) => /(?:^|[,\s])noindex(?:$|[,\s])/i.test(value));
  return { canonicalHref, robotsValues, noindex };
}

async function validatePage(sourceUrl, expectedOrigin) {
  const normalizedSource = normalizePageUrl(sourceUrl, expectedOrigin);
  const filePath = pageFileForUrl(normalizedSource);
  let html;
  try {
    html = await readFile(filePath, "utf8");
  } catch (error) {
    return {
      sourceUrl,
      normalizedSource,
      include: false,
      reason: `No exported HTML at ${filePath}: ${error.message}`,
    };
  }

  const metadata = pageMetadata(html);
  if (metadata.noindex) {
    return { sourceUrl, normalizedSource, include: false, reason: "HTML robots directive contains noindex" };
  }
  if (!metadata.canonicalHref) {
    return { sourceUrl, normalizedSource, include: false, reason: "HTML has no canonical link" };
  }

  let canonical;
  try {
    canonical = normalizePageUrl(new URL(metadata.canonicalHref, normalizedSource).href, expectedOrigin);
  } catch (error) {
    return { sourceUrl, normalizedSource, include: false, reason: `Invalid canonical: ${error.message}` };
  }

  if (canonical !== normalizedSource) {
    return {
      sourceUrl,
      normalizedSource,
      canonical,
      include: false,
      reason: "HTML canonical does not match the normalized sitemap URL",
    };
  }

  return {
    sourceUrl,
    normalizedSource,
    canonical,
    include: true,
    reason: "Exported HTML exists, is indexable, and self-canonical",
  };
}

function buildXml(entries) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];

  for (const entry of entries) {
    lines.push("  <url>");
    lines.push(`    <loc>${escapeXml(entry.loc)}</loc>`);
    for (const alternate of entry.alternates) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(alternate.hreflang)}" href="${escapeXml(alternate.href)}" />`,
      );
    }
    lines.push("  </url>");
  }

  lines.push("</urlset>", "");
  return lines.join("\n");
}

const sourceXml = await readFile(inputFile, "utf8");
const sourceEntries = parseSitemap(sourceXml);
const firstUrl = new URL(sourceEntries[0].loc);
const siteOrigin = firstUrl.origin;
if (firstUrl.protocol !== "https:") throw new Error("The sitemap must use HTTPS URLs.");

const rejectedSourceEntries = [];
const pageChecks = [];
const validBySource = new Map();
const validByCanonical = new Map();
const normalizedSourceEntries = [];

for (const entry of sourceEntries) {
  let normalizedSource;
  try {
    normalizedSource = normalizePageUrl(entry.loc, siteOrigin);
  } catch (error) {
    rejectedSourceEntries.push({ loc: entry.loc, reason: error.message });
    continue;
  }

  if (validBySource.has(normalizedSource)) {
    rejectedSourceEntries.push({ loc: entry.loc, reason: "Duplicate URL after trailing-slash normalization" });
    continue;
  }

  const check = await validatePage(entry.loc, siteOrigin);
  pageChecks.push(check);
  normalizedSourceEntries.push({ ...entry, normalizedSource, check });
  if (check.include) {
    validBySource.set(normalizedSource, check.canonical);
    validByCanonical.set(check.canonical, { loc: check.canonical, alternates: [], alternateSignature: null });
  } else {
    rejectedSourceEntries.push({ loc: entry.loc, reason: check.reason });
  }
}

const alternateSets = new Map();
let alternateEntriesOmitted = 0;
for (const entry of normalizedSourceEntries) {
  if (!entry.check.include || entry.alternates.length === 0) continue;

  const mapped = [];
  let complete = true;
  const seenLanguages = new Set();
  for (const alternate of entry.alternates) {
    const languageKey = alternate.hreflang.toLowerCase();
    if (seenLanguages.has(languageKey)) complete = false;
    seenLanguages.add(languageKey);

    let normalizedHref;
    try {
      normalizedHref = normalizePageUrl(alternate.href, siteOrigin);
    } catch {
      complete = false;
      continue;
    }
    const canonicalHref = validBySource.get(normalizedHref);
    if (!canonicalHref) {
      complete = false;
      continue;
    }
    mapped.push({ hreflang: alternate.hreflang, href: canonicalHref });
  }

  if (!complete || mapped.length !== entry.alternates.length) {
    alternateEntriesOmitted += 1;
    continue;
  }

  mapped.sort((a, b) => a.hreflang.localeCompare(b.hreflang));
  const signature = JSON.stringify(mapped);
  const current = validByCanonical.get(entry.check.canonical);
  if (!current) continue;
  current.alternateSignature = signature;
  if (!alternateSets.has(signature)) alternateSets.set(signature, mapped);
}

for (const current of validByCanonical.values()) {
  if (!current.alternateSignature) continue;
  const alternates = alternateSets.get(current.alternateSignature);
  if (!alternates || !alternates.some((alternate) => alternate.href === current.loc)) {
    alternateEntriesOmitted += 1;
    continue;
  }

  const reciprocal = alternates.every((alternate) => {
    const target = validByCanonical.get(alternate.href);
    return target?.alternateSignature === current.alternateSignature;
  });
  if (reciprocal) current.alternates = alternates;
  else alternateEntriesOmitted += 1;
}

const outputEntries = [...validByCanonical.values()]
  .map(({ loc, alternates }) => ({ loc, alternates }))
  .sort((a, b) => a.loc.localeCompare(b.loc));

if (outputEntries.length === 0) throw new Error("No valid canonical pages remained. Sitemap was not written.");
if (outputEntries.length > MAX_URLS) throw new Error(`Sitemap exceeds ${MAX_URLS} URL entries.`);

const outputXml = buildXml(outputEntries);
const outputBytes = Buffer.byteLength(outputXml, "utf8");
if (outputBytes > MAX_BYTES) throw new Error("Sitemap exceeds Google's 50 MB uncompressed limit.");

await writeFile(outputFile, outputXml, "utf8");

const normalizedCount = pageChecks.filter((check) => check.include && check.sourceUrl !== check.normalizedSource).length;
const hreflangGroups = new Set(
  [...validByCanonical.values()].map((entry) => entry.alternateSignature).filter(Boolean),
).size;

console.log(`Source URLs: ${sourceEntries.length}`);
console.log(`Canonical, indexable export pages kept: ${outputEntries.length}`);
console.log(`Source URLs normalized to canonical slash format: ${normalizedCount}`);
console.log(`Reciprocal hreflang sets preserved: ${hreflangGroups}`);
console.log(`Source entries excluded or collapsed: ${sourceEntries.length - outputEntries.length}`);
console.log(`Hreflang entries omitted after validation: ${alternateEntriesOmitted}`);
console.log(`Output size: ${outputBytes} bytes`);
console.log(`Written: ${outputFile}`);

if (rejectedSourceEntries.length > 0) {
  console.log("Excluded source entries:");
  for (const entry of rejectedSourceEntries) console.log(`- ${entry.loc}: ${entry.reason}`);
}
