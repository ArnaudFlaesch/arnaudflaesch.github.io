import Link from "next/link";
import ResponsiveImg from "~/components/ui/ResponsiveImg";
import type { Locale } from "~/data/SiteData";
import type { BlogPost } from "~/utils/content";
import { formatDate, FULL_DATE } from "~/utils/date";
import { getLocalePath } from "~/utils/i18n";
import "./blog.scss";

// Full width below sm, at most 300 px from sm
const THUMBNAIL_SIZES = "(min-width: 600px) 300px, 100vw";

export default function PostList({ posts, locale }: Readonly<{ posts: BlogPost[]; locale: Locale }>) {
  return (
    <ol className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <article className="post-list-item" itemScope itemType="https://schema.org/Article">
            <Link href={getLocalePath(post.path, locale)}>
              <header>
                <h2 itemProp="headline">{post.title}</h2>
                <time dateTime={post.date}>{formatDate(post.date, locale, FULL_DATE)}</time>
              </header>
              <div className="article-preview">
                <ResponsiveImg
                  src={`/blog/${post.image}`}
                  sizes={THUMBNAIL_SIZES}
                  width={300}
                  className="blog-thumbnail"
                  // Decorative: the link is already named by the title of the post
                  alt=""
                />
                <p className="description" itemProp="description">
                  {post.description}
                </p>
              </div>
            </Link>
          </article>
        </li>
      ))}
    </ol>
  );
}
