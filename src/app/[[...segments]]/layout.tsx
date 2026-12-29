import type { Viewport } from "next";
import type { ReactNode } from "react";
import { PWA_THEME_COLOR } from "~/app/manifest";
import RootDocument, { rootMetadata } from "~/components/layout/RootDocument";
import { parsePath } from "~/utils/i18n";

export const metadata = rootMetadata;

export const viewport: Viewport = { themeColor: PWA_THEME_COLOR };

type RootLayoutProps = { children: ReactNode; params: Promise<{ segments?: string[] }> };

/** Root layout: placed under the route segments so that <html lang> follows the language of the page. */
export default async function RootLayout({ children, params }: Readonly<RootLayoutProps>) {
  const { segments = [] } = await params;
  return <RootDocument locale={parsePath(segments.join("/")).locale}>{children}</RootDocument>;
}
