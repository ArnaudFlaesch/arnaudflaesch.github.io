import type { MetadataRoute } from "next";
import { LOCALES, siteUrl } from "~/data/SiteData";
import { getSitePaths } from "~/utils/content";
import { getLocalePath } from "~/utils/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = getSitePaths();
  return LOCALES.flatMap((locale) => paths.map((path) => ({ url: `${siteUrl}${getLocalePath(path, locale)}` })));
}
