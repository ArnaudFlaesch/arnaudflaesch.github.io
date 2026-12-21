import type { MetadataRoute } from "next";
import { DEFAULT_LOCALE, fullName, jobName } from "~/data/SiteData";
import { t } from "~/utils/i18n";

export const dynamic = "force-static";

/** Midnight of the header, in both themes */
export const PWA_THEME_COLOR = "#0e1424";

/** Web app manifest: lets the site be installed as an app */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${fullName} - ${t(jobName, DEFAULT_LOCALE)}`,
    short_name: "AF",
    description: t("INDEX.PAGE.DESCRIPTION", DEFAULT_LOCALE),
    lang: DEFAULT_LOCALE,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: PWA_THEME_COLOR,
    theme_color: PWA_THEME_COLOR,
    icons: [
      { src: "/pwa/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/pwa/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/pwa/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/pwa/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
    ]
  };
}
