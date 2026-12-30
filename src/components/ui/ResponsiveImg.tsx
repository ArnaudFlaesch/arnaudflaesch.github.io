import type { ComponentProps } from "react";
import { getResponsiveImage } from "~/utils/images";

interface ResponsiveImgProps extends ComponentProps<"img"> {
  src: string;
  alt: string;
  /** Displayed width of the image, for the browser to pick the smallest version large enough for the screen */
  sizes: string;
}

/** Image with its WebP versions in the srcset attribute, when scripts/responsive-images.mjs made them */
export default function ResponsiveImg({ src, alt, sizes, ...props }: Readonly<ResponsiveImgProps>) {
  const image = getResponsiveImage(src);
  return <img {...props} src={image.src} srcSet={image.srcSet} sizes={image.srcSet ? sizes : undefined} alt={alt} />;
}
