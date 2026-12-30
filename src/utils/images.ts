import responsiveImages from "~/data/responsiveImages.json";

// Below md, the blog images take the width of the page; from md, at most 600 px
export const BLOG_IMAGE_SIZES = "(min-width: 900px) 600px, 100vw";

export interface ResponsiveImage {
  /** The largest version, also shown in the enlarged view */
  src: string;
  srcSet?: string;
}

/**
 * The WebP versions of an image of the public folder, made by scripts/responsive-images.mjs. An image without them
 * (a GIF, or an image added without running "npm run images") is returned as it is.
 */
export function getResponsiveImage(src: string): ResponsiveImage {
  const versions = (responsiveImages as Record<string, { src: string; width: number }[]>)[src];
  if (!versions?.length) {
    return { src };
  }
  return {
    src: versions[versions.length - 1].src,
    srcSet: versions.map((version) => `${version.src} ${version.width}w`).join(", ")
  };
}
