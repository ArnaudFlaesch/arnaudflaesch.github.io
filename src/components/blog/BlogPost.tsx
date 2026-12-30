import Link from "next/link";
import Bio from "~/components/blog/Bio";
import BlogPostBody from "~/components/blog/BlogPostBody";
import ShareButtons from "~/components/blog/ShareButtons";
import { type Locale, siteUrl } from "~/data/SiteData";
import type { BlogPost as Post } from "~/utils/content";
import { formatDate, FULL_DATE } from "~/utils/date";
import { getLocalePath, t } from "~/utils/i18n";
import "./blog.scss";

interface BlogPostProps {
  post: Post;
  previous?: Post;
  next?: Post;
  locale: Locale;
}

export default function BlogPost({ post, previous, next, locale }: Readonly<BlogPostProps>) {
  return (
    <>
      <article className="blog-post" itemScope itemType="https://schema.org/Article">
        <header>
          <h1 itemProp="headline">{post.title}</h1>
          <p>
            <time dateTime={post.date}>{formatDate(post.date, locale, FULL_DATE)}</time>
          </p>
          {post.description}
        </header>
        <BlogPostBody
          illustration={`/blog/${post.image}`}
          illustrationAlt="Illustration article"
          illustrationCaption={post.imageSubtitle}
          html={post.html}
          enlargeLabel={t("IMAGE.ENLARGE", locale)}
          closeLabel={t("CLOSE", locale)}
        />
        <hr />
        <footer className="blog-post-footer">
          <Bio locale={locale} />
          <div className="share-article-container">
            <span>{t("SHARE.ARTICLE", locale)}</span>
            <ShareButtons url={`${siteUrl}${post.path}`} locale={locale} />
          </div>
        </footer>
      </article>

      <nav className="blog-post-nav">
        <ul>
          <li>
            {previous && (
              <Link href={getLocalePath(previous.path, locale)} rel="prev">
                ← {previous.title}
              </Link>
            )}
          </li>
          <li>
            {next && (
              <Link href={getLocalePath(next.path, locale)} rel="next">
                {next.title} →
              </Link>
            )}
          </li>
        </ul>
      </nav>
    </>
  );
}
