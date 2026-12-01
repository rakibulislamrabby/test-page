import {
  MEDIUM_BLOG_FEED_URLS,
  MEDIUM_BLOG_PROFILE_URL,
} from "@/content/medium-blog";

export interface MediumBlogPost {
  id: string;
  title: string;
  url: string;
  publishedAt: string;
  author: string;
  excerpt: string;
  imageUrl?: string;
  /** `contain` keeps a title graphic fully visible inside the card. */
  imageFit?: "cover" | "contain";
  categories: string[];
  /** False for an article hosted on this site. Medium posts stay external. */
  external?: boolean;
  cta?: string;
}

const FEED_HEADERS = {
  Accept: "application/rss+xml, application/xml, text/xml, */*",
  "User-Agent":
    "AxilerBlogSync/1.0 (+https://www.axiler.com/blog; RSS reader for public Medium feed)",
};

function stripCdata(value: string) {
  return value.replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim();
}

function decodeEntities(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extractTag(block: string, tag: string) {
  const escaped = tag.replace(":", "\\:");
  const match = block.match(new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)</${escaped}>`, "i"));
  if (!match?.[1]) return undefined;
  return decodeEntities(stripCdata(match[1]).trim());
}

function extractItemLink(block: string) {
  const linkTag = extractTag(block, "link");
  if (linkTag && linkTag.startsWith("http")) {
    return linkTag;
  }

  const atomLink = block.match(/<link[^>]+href="([^"]+)"[^>]*\/?>/i)?.[1];
  return atomLink?.startsWith("http") ? atomLink : undefined;
}

function cleanMediumUrl(url: string) {
  return url.split("?")[0];
}

function postIdFromItem(block: string, url: string) {
  const guid = extractTag(block, "guid");
  if (guid) {
    const guidMatch = guid.match(/([a-f0-9]{8,})/i);
    if (guidMatch?.[1]) return guidMatch[1];
  }

  const urlMatch = url.match(/([a-f0-9]{8,})(?:\?|$)/i);
  return urlMatch?.[1] ?? url;
}

function extractFirstImage(html: string) {
  const match = html.match(/<img[^>]+src="([^"]+)"/i);
  if (!match?.[1] || match[1].includes("/_/stat?")) return undefined;
  return match[1];
}

function buildExcerpt(html: string, maxLength = 180) {
  const text = decodeEntities(
    html
      .replace(/<figure[\s\S]*?<\/figure>/gi, " ")
      .replace(/<img[^>]*>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );

  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

function parseMediumRss(xml: string): MediumBlogPost[] {
  const items = xml.split("<item>").slice(1);
  const posts: MediumBlogPost[] = [];
  const seenIds = new Set<string>();

  for (const block of items) {
    const title = extractTag(block, "title");
    const link = extractItemLink(block);
    const publishedAt = extractTag(block, "pubDate");
    const author = extractTag(block, "dc:creator") ?? "Axiler";
    const content = extractTag(block, "content:encoded") ?? "";

    if (!title || !link || !publishedAt) continue;

    const url = cleanMediumUrl(link);
    const id = postIdFromItem(block, url);
    if (seenIds.has(id)) continue;
    seenIds.add(id);

    const categoryMatches = [...block.matchAll(/<category><!\[CDATA\[([^\]]+)\]\]><\/category>/g)];
    const categories = categoryMatches.map((match) => match[1]).slice(0, 3);

    posts.push({
      id,
      title,
      url,
      publishedAt,
      author,
      excerpt: buildExcerpt(content),
      imageUrl: extractFirstImage(content),
      categories,
    });
  }

  return posts;
}

async function fetchMediumFeedXml(): Promise<string | null> {
  for (const feedUrl of MEDIUM_BLOG_FEED_URLS) {
    try {
      const response = await fetch(feedUrl, {
        // Static export: fetch Medium posts once at build time.
        cache: "force-cache",
        headers: FEED_HEADERS,
      });

      if (!response.ok) continue;

      const xml = await response.text();
      if (xml.includes("<item>")) {
        return xml;
      }
    } catch {
      continue;
    }
  }

  return null;
}

export async function getMediumPosts(limit?: number): Promise<MediumBlogPost[]> {
  try {
    const xml = await fetchMediumFeedXml();
    if (!xml) return [];

    const posts = parseMediumRss(xml);
    return limit ? posts.slice(0, limit) : posts;
  } catch {
    return [];
  }
}

export function formatBlogDate(isoOrRfcDate: string, locale = "en-US") {
  const date = new Date(isoOrRfcDate);
  if (Number.isNaN(date.getTime())) return isoOrRfcDate;

  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function mediumProfileUrl() {
  return MEDIUM_BLOG_PROFILE_URL;
}
