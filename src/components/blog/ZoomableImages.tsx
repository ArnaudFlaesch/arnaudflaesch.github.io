"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import ImageDialog from "~/components/ui/ImageDialog";

interface BlogPostBodyProps {
  illustration: string;
  illustrationAlt: string;
  /** HTML caption of the illustration */
  illustrationCaption?: string;
  /** Article body rendered from the Markdown */
  html: string;
  /** Start of the label of the buttons enlarging an image, followed by its alternative text */
  enlargeLabel: string;
  closeLabel: string;
}

interface Image {
  src: string;
  alt: string;
}

const ZOOMABLE_IMAGE_CLASS = "zoomable-image";

/** Illustration and body of a blog post, each image opening larger in a modal dialog when clicked */
export default function BlogPostBody({
  illustration,
  illustrationAlt,
  illustrationCaption,
  html,
  enlargeLabel,
  closeLabel
}: Readonly<BlogPostBodyProps>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLElement>(null);
  const [image, setImage] = useState<Image>({ src: "", alt: "" });

  // The images of the body come from the Markdown HTML: each is wrapped in a button once the page runs,
  // the images staying as they are without JavaScript
  useEffect(() => {
    for (const img of bodyRef.current?.querySelectorAll("img") ?? []) {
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
  }, [html, enlargeLabel]);

  // React renders the new image before the next paint, so the dialog never shows the previous one
  const open = (src: string, alt: string) => {
    setImage({ src, alt });
    dialogRef.current?.showModal();
  };

  const openBodyImage = (event: MouseEvent<HTMLElement>) => {
    const img = (event.target as Element).closest(`.${ZOOMABLE_IMAGE_CLASS}`)?.querySelector("img");
    if (img) {
      open(img.getAttribute("src") ?? "", img.alt);
    }
  };

  return (
    <>
      <figure>
        <button
          type="button"
          className={ZOOMABLE_IMAGE_CLASS}
          aria-haspopup="dialog"
          aria-label={`${enlargeLabel} ${illustrationAlt}`}
          onClick={() => open(illustration, illustrationAlt)}
        >
          <img className="article-illustration" src={illustration} width={600} alt={illustrationAlt} />
        </button>
        {illustrationCaption && <figcaption dangerouslySetInnerHTML={{ __html: illustrationCaption }} />}
      </figure>
      <section
        ref={bodyRef}
        itemProp="articleBody"
        dangerouslySetInnerHTML={{ __html: html }}
        onClick={openBodyImage}
      />
      <ImageDialog ref={dialogRef} src={image.src} alt={image.alt} closeLabel={closeLabel} />
    </>
  );
}
