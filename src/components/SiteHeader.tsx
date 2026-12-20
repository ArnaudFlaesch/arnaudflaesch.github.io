"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import BookOutlined from "@mui/icons-material/BookOutlined";
import Code from "@mui/icons-material/Code";
import EmailOutlined from "@mui/icons-material/EmailOutlined";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import BusinessCenterOutlined from "@mui/icons-material/BusinessCenterOutlined";
import ThemeToggle from "~/components/ThemeToggle";
import { DEFAULT_LOCALE, fullName, type Locale } from "~/data/SiteData";
import { getLocalePath, parsePath, t } from "~/utils/i18n";

const NAV_LINKS = [
  { path: "/", label: "HOME.LABEL", icon: <HomeOutlined /> },
  { path: "/cv", label: "RESUME.LABEL", icon: <BusinessCenterOutlined /> },
  { path: "/blog", label: "BLOG.LABEL", icon: <BookOutlined /> },
  { path: "/projets", label: "PROJECTS.LABEL", icon: <Code /> },
  { path: "/contact", label: "CONTACT.LABEL", icon: <EmailOutlined /> }
];

// Flag of the language the button switches to
const LANGUAGE_FLAGS: Record<Locale, { src: string; alt: string }> = {
  en: { src: "/icons/languages/us-flag.png", alt: "us flag" },
  fr: { src: "/icons/languages/french-flag.png", alt: "french flag" }
};

export default function SiteHeader({ locale, pathname }: { locale: Locale; pathname: string }) {
  const router = useRouter();
  const currentPath = `/${parsePath(pathname).segments.join("/")}`;
  const otherLocale: Locale = locale === DEFAULT_LOCALE ? "en" : DEFAULT_LOCALE;
  const otherLocaleFlag = LANGUAGE_FLAGS[otherLocale];

  const isActive = (path: string) =>
    path === "/" ? currentPath === "/" : currentPath === path || currentPath.startsWith(`${path}/`);

  return (
    <div id="portfolio-header">
      <h1>
        <Link href={getLocalePath("/", locale)}>{fullName}</Link>
      </h1>
      <nav id="right-navbar">
        <div id="url-list">
          {NAV_LINKS.map(({ path, label, icon }) => {
            const active = isActive(path);
            return (
              <Link
                key={path}
                className={active ? "active" : undefined}
                aria-current={active ? "page" : undefined}
                href={getLocalePath(path, locale)}
              >
                {icon}
                <span className="nav-label">{t(label, locale)}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div id="header-actions">
        <ThemeToggle locale={locale} />
        <div id="switch-language">
          <button type="button" onClick={() => router.push(getLocalePath(currentPath, otherLocale))}>
            <img height={30} alt={otherLocaleFlag.alt} src={otherLocaleFlag.src} />
          </button>
        </div>
      </div>
    </div>
  );
}
