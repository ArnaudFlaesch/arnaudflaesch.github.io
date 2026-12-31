import type { Viewport } from "next";
import type { ReactNode } from "react";
import { PWA_THEME_COLOR } from "~/app/manifest";
import ServiceWorkerRegistration from "~/components/layout/ServiceWorkerRegistration";
import SiteLayout from "~/components/layout/SiteLayout";
import { DEFAULT_LOCALE, type Locale } from "~/data/SiteData";
import { buildMetadata } from "~/utils/seo";
import { THEME_INIT_SCRIPT } from "~/utils/theme";
import "~/styles/base.scss";
import "~/styles/layout.scss";

/** Metadata shared by every page, completed by the metadata of each page. */
export const rootMetadata = {
  ...buildMetadata({ path: "/", locale: DEFAULT_LOCALE }),
  appleWebApp: { capable: true, title: "AF", statusBarStyle: "black-translucent" as const },
  // "AF" monogram: vector for current browsers, .ico (16, 32 and 48 px) for the others
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" }
    ],
    apple: "/pwa/apple-touch-icon.png"
  }
};

/** Viewport shared by every page: the browser UI takes the color of the header. */
export const rootViewport: Viewport = { themeColor: PWA_THEME_COLOR };

/** The <html> document of every page, in the language of the page. */
export default function RootDocument({ locale, children }: Readonly<{ locale: Locale; children: ReactNode }>) {
  return (
    // The theme script adds a class to <html> before hydration
    <html lang={locale} suppressHydrationWarning>
      <meta name="google-site-verification" content="De4UXYCLLCk9AXMfS7hMH5txDz3Syv4RquiJyQqjcCI" />
      <body>
        {/*
          Blocks the parser to apply the theme before the content is painted (next/script's beforeInteractive does not).
          Kept out of <head>: React hydrates the first <script> it finds there, so a script injected by a browser
          extension or by Cypress would be mistaken for this one and break hydration.
        */}
        <script {...THEME_INIT_SCRIPT} />
        <SiteLayout>{children}</SiteLayout>
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
