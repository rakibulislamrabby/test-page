export const MEDIUM_BLOG_HANDLE = "axilerblog";

/** Medium’s canonical RSS format: https://medium.com/feed/@{handle} */
export const MEDIUM_BLOG_FEED_URL = `https://medium.com/feed/@${MEDIUM_BLOG_HANDLE}`;

/** Fallback feeds if the primary URL is blocked or stale in production. */
export const MEDIUM_BLOG_FEED_URLS = [
  MEDIUM_BLOG_FEED_URL,
  `https://medium.com/@${MEDIUM_BLOG_HANDLE}/feed`,
  "https://axilerblog.medium.com/feed",
] as const;

export const MEDIUM_BLOG_PROFILE_URL = "https://axilerblog.medium.com/";
