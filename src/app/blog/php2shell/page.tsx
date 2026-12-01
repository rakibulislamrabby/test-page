import type { Metadata } from "next";
import { Php2ShellArticle } from "@/components/v2-component/blog/Php2ShellArticle";
import { php2shellMeta, PHP2SHELL_IMAGE } from "@/content/php2shell-blog";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  return buildPageMetadata({
    title: php2shellMeta.title,
    description: php2shellMeta.description,
    path: "/blog/php2shell",
    ogImage: PHP2SHELL_IMAGE,
    keywords: php2shellMeta.keywords,
    locale,
  });
}

export default async function Page({ params }: Props) {
  const locale = await readLocale(params);
  return <Php2ShellArticle locale={locale} />;
}
