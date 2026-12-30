"use client";

import CloseOutlined from "@mui/icons-material/CloseOutlined";
import type { MouseEvent, RefObject } from "react";
import "./image-dialog.scss";

interface ImageDialogProps {
  /** Opened with ref.current.showModal() */
  ref: RefObject<HTMLDialogElement | null>;
  src: string;
  alt: string;
  closeLabel: string;
  width?: number;
  height?: number;
}

/**
 * Image shown larger in a modal dialog, at most at its natural size and within the screen.
 * Closed with Escape, its button or a click outside the image; the browser then gives the focus back to the opener.
 */
export default function ImageDialog({ ref, src, alt, closeLabel, width, height }: Readonly<ImageDialogProps>) {
  const close = () => ref.current?.close();

  // A click on the backdrop reaches the dialog itself, a click on its content reaches a child
  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      close();
    }
  };

  // Lazy: the image of a closed dialog is not displayed, so it only loads once the dialog opens
  return (
    <dialog ref={ref} className="image-dialog" aria-label={alt} onClick={closeOnBackdropClick}>
      {src && <img src={src} alt={alt} width={width} height={height} loading="lazy" />}
      <button type="button" className="image-dialog-close" aria-label={closeLabel} onClick={close}>
        <CloseOutlined aria-hidden />
      </button>
    </dialog>
  );
}
