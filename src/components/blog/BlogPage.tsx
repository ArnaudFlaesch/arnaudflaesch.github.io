import RssFeed from "@mui/icons-material/RssFeed";
import PostList from "~/components/blog/PostList";
import { type Locale, rssFeedFile } from "~/data/SiteData";
import { getAllPosts } from "~/utils/content";
import { t } from "~/utils/i18n";
import "./blog.scss";

export default function BlogPage({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <>
      <div id="rss-link-container">
        <span>{t("RSS.FEED.MESSAGE", locale)} :</span>
        <a href={rssFeedFile} aria-label={t("RSS.FEED.MESSAGE", locale)}>
          <RssFeed id="rss-feed-icon" aria-hidden />
        </a>
      </div>
      <PostList posts={getAllPosts()} locale={locale} />
    </>
  );
}
