import type { Viewport } from "next";
import type { ReactNode } from "react";
import { PWA_THEME_COLOR } from "~/app/manifest";
import ServiceWorkerRegistration from "~/components/ServiceWorkerRegistration";
import SiteLayout from "~/components/SiteLayout";
import { DEFAULT_LOCALE } from "~/data/SiteData";
import { buildMetadata } from "~/utils/seo";
import { THEME_INIT_SCRIPT } from "~/utils/theme";
import "~/styles/base.scss";
import "~/styles/layout.scss";
import "~/styles/blog.scss";
import "~/styles/cv.scss";
import "~/styles/projects.scss";
import "~/styles/contact.scss";

export const metadata = {
  ...buildMetadata({ path: "/", locale: DEFAULT_LOCALE }),
  appleWebApp: { capable: true, title: "AF", statusBarStyle: "black-translucent" },
  // "AF" monogram: vector for current browsers, .ico (16, 32 and 48 px) for the others
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" }
    ],
    apple: "/pwa/apple-touch-icon.png"
  }
};

export const viewport: Viewport = { themeColor: PWA_THEME_COLOR };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script adds a class to <html> before hydration
    <html lang={DEFAULT_LOCALE} suppressHydrationWarning>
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
