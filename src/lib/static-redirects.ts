/** Renamed product and solution slugs. Whole pages that were removed 404 instead. */
export const productSlugRedirects: Record<string, string> = {
  shield: "agentic-waf",
  codeguard: "agentic-code-analysis",
  "agentic-sast": "agentic-code-analysis",
  strike: "agentic-dast",
  "api-fortress": "api-security",
  "api-mcp-security": "api-security",
  "cloud-security": "agentic-cloud-security",
};

export const solutionSlugRedirects: Record<string, string> = {
  "agentic-sast": "agentic-code-analysis",
};

/** Old section ids kept working after the Agentic Code Analysis route rename. */
export const hashRedirects: Record<string, string> = {
  "code-review": "sast",
  "package-vulnerabilities": "sca",
};

export function withTrailingSlash(path: string) {
  if (path === "/") return path;
  return path.endsWith("/") ? path : `${path}/`;
}
