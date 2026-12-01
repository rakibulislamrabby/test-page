import type { MediumBlogPost } from "@/lib/medium-feed";

export const PHP2SHELL_PATH = "/blog/php2shell/";
export const PHP2SHELL_IMAGE = "/assets/blogs/PHP2Shell.jpeg";

export const php2shellPost: MediumBlogPost = {
  id: "php2shell",
  title: "PHP2Shell: Why Waiting for a Patch Rollout Could Cost You",
  url: PHP2SHELL_PATH,
  publishedAt: "2026-10-22",
  author: "Axiler",
  excerpt:
    "The security patch is available. But what protects your applications while it is still being deployed?",
  imageUrl: PHP2SHELL_IMAGE,
  imageFit: "contain",
  categories: ["PHP security", "Agentic WAF", "Athena"],
  external: false,
  cta: "Read article",
};

export const php2shellMeta = {
  title: "PHP2Shell: Why Waiting for a Patch Rollout Could Cost You",
  description:
    "The security patch is available. But what protects your applications while it is still being deployed?",
  keywords: [
    "PHP2Shell",
    "CVE-2026-109618",
    "CVE-2026-109619",
    "PHP security",
    "virtual patching",
  ],
};
