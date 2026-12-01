/** Set NEXT_PUBLIC_ZOOMINFO_PROJECT_KEY to an empty string to disable tracking. */
export const zoomInfoConfig = {
  projectKey: process.env.NEXT_PUBLIC_ZOOMINFO_PROJECT_KEY ?? "24d3db47bc1789020543",
  tagUrl: "https://js.zi-scripts.com/zi-tag.js",
} as const;
