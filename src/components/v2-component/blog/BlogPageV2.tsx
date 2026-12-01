import { ArrowRight, ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { Link } from "@/i18n/navigation";
import { mediumProfileUrl, type MediumBlogPost } from "@/lib/medium-feed";
import "../home/home.css";
import "@/components/blog/BlogPageContent.css";
import "./blog-page-v2.css";
import { routing, type Locale } from "@/i18n/routing";

export async function BlogPageV2({
  posts,
  locale = routing.defaultLocale,
}: {
  posts: MediumBlogPost[];
  locale?: Locale;
}) {
  const [featured, ...rest] = posts;
  const t = await getTranslations({ locale, namespace: "Blog" });

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="blog-page">
        <section className="v2-blog-hero">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-blog-hero__inner">
            <p className="v2-kicker">
              <span>{t("hero.kicker")}</span>
              {t("hero.kickerSub")}
            </p>
            <h1>
              {t("hero.title")}
              <span>{t("hero.titleEmphasis")}</span>
            </h1>
            <p className="v2-blog-hero__sub">
              {t("hero.sub")}
            </p>
            <div className="v2-actions v2-blog-hero__actions">
              <a
                href={mediumProfileUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-btn v2-btn-ghost"
              >
                {t("hero.follow")}
                <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <Link href="/book-a-call" className="v2-btn v2-btn-light">
                {t("hero.bookDemo")}
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {posts.length ? (
          <section className="blog-page__content">
            <div className="blog-page__inner">
              {featured ? (
                <div className="blog-page__featured">
                  <p className="overline">{t("latest")}</p>
                  <BlogPostCard
                    post={featured}
                    featured
                    locale={locale}
                    readLabel={t("readOnMedium")}
                  />
                </div>
              ) : null}

              {rest.length ? (
                <div className="blog-page__grid">
                  {rest.map((post) => (
                    <BlogPostCard
                      key={post.id}
                      post={post}
                      locale={locale}
                      readLabel={t("readOnMedium")}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        ) : (
          <section className="blog-page__empty">
            <div className="blog-page__inner center">
              <p className="blog-page__sub">
                {t("empty.copy")}
              </p>
              <a
                href={mediumProfileUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-btn v2-btn-navy"
              >
                {t("empty.open")}
                <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </section>
        )}
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}
