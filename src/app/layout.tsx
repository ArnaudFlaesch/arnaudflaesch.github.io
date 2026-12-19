import type { ReactNode } from "react";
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

export const metadata = buildMetadata({ path: "/", locale: DEFAULT_LOCALE });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script adds a class to <html> before hydration
    <html lang={DEFAULT_LOCALE} suppressHydrationWarning>
      <body>
        {/*
          Blocks the parser to apply the theme before the content is painted (next/script's beforeInteractive does not).
          Kept out of <head>: React hydrates the first <script> it finds there, so a script injected by a browser
          extension or by Cypress would be mistaken for this one and break hydration.
        */}
        <script {...THEME_INIT_SCRIPT} />
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
