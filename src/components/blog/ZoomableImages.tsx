"use client";

import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import ImageDialog from "~/components/ui/ImageDialog";

interface ZoomableImagesProps {
  /** Start of the label of the buttons enlarging an image, followed by its alternative text */
  enlargeLabel: string;
  closeLabel: string;
  children: ReactNode;
}

interface Image {
  src: string;
  alt: string;
}

const ZOOMABLE_IMAGE_CLASS = "zoomable-image";

/** Each image of the content (illustration and body of a blog post) opens larger in a modal dialog when clicked */
export default function ZoomableImages({ enlargeLabel, closeLabel, children }: Readonly<ZoomableImagesProps>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [image, setImage] = useState<Image>({ src: "", alt: "" });

  // The content is rendered on the server, partly from the Markdown HTML: each image is wrapped in a button once the
  // page runs, the images staying as they are without JavaScript
  useEffect(() => {
    for (const img of contentRef.current?.querySelectorAll("img") ?? []) {
      if (img.parentElement?.classList.contains(ZOOMABLE_IMAGE_CLASS)) {
        continue;
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = ZOOMABLE_IMAGE_CLASS;
      button.ariaHasPopup = "dialog";
      button.ariaLabel = `${enlargeLabel} ${img.alt}`;
      img.replaceWith(button);
      button.append(img);
    }
  }, [enlargeLabel]);

  // The dialog shows the src of the image, its largest version (the srcset gives the smaller ones). React renders the
  // new image before the next paint, so the dialog never shows the previous one.
  const openImage = (event: MouseEvent<HTMLDivElement>) => {
    const img = (event.target as Element).closest(`.${ZOOMABLE_IMAGE_CLASS}`)?.querySelector("img");
    if (img) {
      setImage({ src: img.getAttribute("src") ?? "", alt: img.alt });
      dialogRef.current?.showModal();
    }
  };

  return (
    <>
      <div ref={contentRef} className="zoomable-images" onClick={openImage}>
        {children}
      </div>
      <ImageDialog ref={dialogRef} src={image.src} alt={image.alt} closeLabel={closeLabel} />
    </>
  );
}
