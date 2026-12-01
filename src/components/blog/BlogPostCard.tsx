import Image from "next/image";
import { LucideIcon } from "@/components/LucideIcon";
import { Link } from "@/i18n/navigation";
import { formatBlogDate, type MediumBlogPost } from "@/lib/medium-feed";
import "./BlogPostCard.css";

interface BlogPostCardProps {
  post: MediumBlogPost;
  featured?: boolean;
  locale?: string;
  readLabel?: string;
}

function authorInitials(author: string) {
  return author
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function BlogPostCard({
  post,
  featured = false,
  locale = "en",
  readLabel = "Read on Medium",
}: BlogPostCardProps) {
  const category = post.categories[0];
  const external = post.external !== false;
  const className = `blog-post-card${featured ? " blog-post-card--featured" : ""}`;
  const card = (
    <>
      <div className="blog-post-card__media">
        {post.imageUrl ? (
          <Image
            src={post.imageUrl}
            alt=""
            fill
            sizes={featured ? "(max-width: 960px) 100vw, 50vw" : "(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            className={`blog-post-card__image${post.imageFit === "contain" ? " is-contain" : ""}`}
            priority={featured}
          />
        ) : (
          <div className="blog-post-card__placeholder" aria-hidden="true">
            <LucideIcon name="newspaper" size={28} />
          </div>
        )}
      </div>

      <div className="blog-post-card__body">
        {category ? (
          <span className="blog-post-card__tag tag tag-sky">{category}</span>
        ) : null}
        <h3 className="blog-post-card__title">{post.title}</h3>
        <p className="blog-post-card__excerpt">{post.excerpt}</p>
        <div className="blog-post-card__footer">
          <div className="blog-post-card__author">
            <span className="blog-post-card__avatar">{authorInitials(post.author)}</span>
            <span>{post.author}</span>
          </div>
          <div className="blog-post-card__footer-end">
            <time className="blog-post-card__date" dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt, locale)}
            </time>
            <span className="blog-post-card__external">
              <LucideIcon name={external ? "external-link" : "arrow-right"} size={14} />
              {post.cta ?? readLabel}
            </span>
          </div>
        </div>
      </div>
    </>
  );

  if (!external) {
    return (
      <Link href={post.url} className={className}>
        {card}
      </Link>
    );
  }

  return (
    <a href={post.url} target="_blank" rel="noopener noreferrer" className={className}>
      {card}
    </a>
  );
}
