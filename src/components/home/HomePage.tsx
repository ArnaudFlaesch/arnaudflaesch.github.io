import Link from "next/link";
import type { ReactNode } from "react";
import PostList from "~/components/blog/PostList";
import { city, company, fullName, jobName, type Locale, rssFeedFile } from "~/data/SiteData";
import { getAllPosts } from "~/utils/content";
import { getLocalePath, t } from "~/utils/i18n";
import "./home.scss";

const RECENT_POSTS_COUNT = 5;

/** A command typed after the prompt. */
function Command({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <p className="terminal-command">
      <span className="terminal-prompt">~ $</span> {children}
    </p>
  );
}

export default function HomePage({ locale }: Readonly<{ locale: Locale }>) {
  // The pages of the site, listed like the entries of a directory, each with a comment describing it
  const siteEntries = [
    { name: "cv/", href: getLocalePath("/cv", locale), description: t("CV.MESSAGE", locale) },
    { name: "projets/", href: getLocalePath("/projets", locale), description: t("PROJECTS.MESSAGE", locale) },
    { name: "blog/", href: getLocalePath("/blog", locale), description: t("BLOG.MESSAGE", locale) },
    { name: "rss.xml", href: rssFeedFile, description: t("RSS.FEED", locale) },
    { name: "contact/", href: getLocalePath("/contact", locale), description: t("CONTACT.MESSAGE", locale) }
  ];

  return (
    <>
      <section id="home-terminal" aria-label={t("SITE.CONTENT", locale)}>
        <div className="terminal-bar">arnaud@flaesch: ~</div>
        <div className="terminal-body">
          <Command>whoami</Command>
          <p className="terminal-output">
            {fullName} — {t(jobName, locale)} @ {company}, {city}
          </p>
          <Command>ls -1 site/</Command>
          <ul className="terminal-output terminal-listing">
            {siteEntries.map(({ name, href, description }) => (
              <li key={name}>
                {href === rssFeedFile ? (
                  <a id="rss-feed-link" href={href}>
                    {name}
                  </a>
                ) : (
                  <Link href={href}>{name}</Link>
                )}
                <span className="terminal-comment"># {description}</span>
              </li>
            ))}
          </ul>
          <p className="terminal-command terminal-last-line">
            <span className="terminal-prompt">~ $</span>
          </p>
        </div>
      </section>

      <h2 id="blog-title">
        <Link href={getLocalePath("/blog", locale)}>{t("RECENT.ARTICLES", locale)}</Link>
      </h2>
      <PostList posts={getAllPosts().slice(0, RECENT_POSTS_COUNT)} locale={locale} />
    </>
  );
}
