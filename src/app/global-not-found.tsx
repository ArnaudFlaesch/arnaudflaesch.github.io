import type { Viewport } from "next";
import { PWA_THEME_COLOR } from "~/app/manifest";
import RootDocument, { rootMetadata } from "~/components/layout/RootDocument";
import NotFoundPage, { notFoundMetadata } from "~/components/not-found/NotFoundPage";
import { DEFAULT_LOCALE } from "~/data/SiteData";

// Page of the URLs matching no route (404.html of the static export): the root layout is under the route segments,
// so this page renders its own document
export const metadata = { ...rootMetadata, ...notFoundMetadata };

export const viewport: Viewport = { themeColor: PWA_THEME_COLOR };

export default function GlobalNotFound() {
  return (
    <RootDocument locale={DEFAULT_LOCALE}>
      <NotFoundPage />
    </RootDocument>
  );
}
