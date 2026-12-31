import type { ReactNode } from "react";
import RootDocument, { rootMetadata, rootViewport } from "~/components/layout/RootDocument";
import { parsePath } from "~/utils/i18n";

export const metadata = rootMetadata;

export const viewport = rootViewport;

type RootLayoutProps = { children: ReactNode; params: Promise<{ segments?: string[] }> };

/** Root layout: placed under the route segments so that <html lang> follows the language of the page. */
export default async function RootLayout({ children, params }: Readonly<RootLayoutProps>) {
  const { segments = [] } = await params;
  return <RootDocument locale={parsePath(segments.join("/")).locale}>{children}</RootDocument>;
}
