"use client";

import type { ComponentPropsWithoutRef } from "react";
import Tooltip from "@mui/material/Tooltip";

type ImageTooltipProps = Omit<ComponentPropsWithoutRef<"img">, "title" | "alt"> & {
  /** Tooltip text */
  title: string;
  alt: string;
};

/**
 * Image with a MUI tooltip, the <img> being created in this client component.
 * When a Server Component passes the <img> as Tooltip children, RSC may serialize it as a lazy reference
 * (e.g. identical elements are deduplicated): Tooltip then wraps it in a <span> during SSR but not on the client,
 * which breaks hydration.
 */
export default function ImageTooltip({ title, alt, ...imageProps }: Readonly<ImageTooltipProps>) {
  return (
    <Tooltip title={title}>
      <img alt={alt} {...imageProps} />
    </Tooltip>
  );
}
