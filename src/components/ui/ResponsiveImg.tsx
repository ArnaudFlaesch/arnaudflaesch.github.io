import type { ComponentProps } from "react";
import { getImageDimensions, getResponsiveImage } from "~/utils/images";

interface ResponsiveImgProps extends Omit<ComponentProps<"img">, "width"> {
  src: string;
  alt: string;
  /** Displayed width of the image, for the browser to pick the smallest version large enough for the screen */
  sizes: string;
  width?: number;
}

/**
 * Image with its WebP versions in the srcset attribute, when scripts/responsive-images.mjs made them, and its width
 * and height attributes: its own size, or the height matching the given width
 */
export default function ResponsiveImg({ src, alt, sizes, width, height, ...props }: Readonly<ResponsiveImgProps>) {
  const image = getResponsiveImage(src);
  const dimensions = height === undefined ? getImageDimensions(image, width) : { width, height };
  return (
    <img
      {...props}
      {...dimensions}
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      alt={alt}
    />
  );
}
