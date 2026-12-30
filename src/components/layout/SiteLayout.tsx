"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import SiteFooter from "~/components/layout/SiteFooter";
import SiteHeader from "~/components/layout/SiteHeader";
import SiteProfile from "~/components/layout/SiteProfile";
import { parsePath } from "~/utils/i18n";
import { useStaleMetadataCleanup } from "~/utils/useStaleMetadataCleanup";

export default function SiteLayout({ children }: Readonly<{ children: ReactNode }>) {
  useStaleMetadataCleanup();
  const pathname = usePathname();
  const { locale, segments } = parsePath(pathname);
  const isBlogPost = segments[0] === "blog" && segments.length > 1;

  return (
    <div id="site-container">
      <header id="fixed-header">
        <SiteHeader locale={locale} pathname={pathname} />
      </header>
      <div id="site-body" className={isBlogPost ? "blog-view" : undefined}>
        <div id="profile-container">
          <SiteProfile locale={locale} isBlogPost={isBlogPost} />
        </div>
        <div id="site-page">
          {/* Keyed by path so the fade-in of the content plays again on each page */}
          <main id="site-content" key={pathname}>
            {children}
          </main>
          <SiteFooter locale={locale} />
        </div>
      </div>
    </div>
  );
}
