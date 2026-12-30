import responsiveImages from "~/data/responsiveImages.json";

// Below md, the blog images take the width of the page; from md, at most 600 px
export const BLOG_IMAGE_SIZES = "(min-width: 900px) 600px, 100vw";

interface ImageEntry {
  width: number;
  height: number;
  versions?: { src: string; width: number }[];
}

export interface ResponsiveImage {
  /** The largest version, also shown in the enlarged view */
  src: string;
  srcSet?: string;
  /** Size of the original image, for the width and height attributes: the browser keeps its space before loading it */
  width?: number;
  height?: number;
}

/**
 * The WebP versions and the size of an image of the public folder, listed by scripts/responsive-images.mjs. An image
 * without versions (a GIF, an SVG or an icon) only has its size; an image added without running "npm run images" is
 * returned as it is.
 */
export function getResponsiveImage(src: string): ResponsiveImage {
  const image = (responsiveImages as Record<string, ImageEntry | undefined>)[src];
  if (!image) {
    return { src };
  }
  const { width, height, versions } = image;
  if (!versions?.length) {
    return { src, width, height };
  }
  return {
    src: versions[versions.length - 1].src,
    srcSet: versions.map((version) => `${version.src} ${version.width}w`).join(", "),
    width,
    height
  };
}

/**
 * The width and height attributes of an image: its own size, or the given width with the height of the same aspect
 * ratio
 */
export function getImageDimensions(image: ResponsiveImage, width?: number): { width?: number; height?: number } {
  if (!image.width || !image.height) {
    return { width };
  }
  if (width === undefined) {
    return { width: image.width, height: image.height };
  }
  return { width, height: Math.round((width * image.height) / image.width) };
}
