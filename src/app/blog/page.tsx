import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BlogPageV2 } from "@/components/v2-component/blog/BlogPageV2";
import { php2shellPost } from "@/content/php2shell-blog";
import { getMediumPosts } from "@/lib/medium-feed";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Blog.meta" });
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/blog",
    locale,
  });
}

export default async function Page({ params }: Props) {
  const locale = await readLocale(params);
  const mediumPosts = await getMediumPosts();
  const posts = [php2shellPost, ...mediumPosts.filter((post) => post.id !== php2shellPost.id)];

  return <BlogPageV2 posts={posts} locale={locale} />;
}
