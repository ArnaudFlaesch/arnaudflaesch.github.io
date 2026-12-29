"use client";

import CloseOutlined from "@mui/icons-material/CloseOutlined";
import ZoomInOutlined from "@mui/icons-material/ZoomInOutlined";
import { useRef, type MouseEvent } from "react";

interface ProjectScreenshotProps {
  src: string;
  alt: string;
  /** Label of the button opening the enlarged screenshot */
  enlargeLabel: string;
  closeLabel: string;
}

const WIDTH = 1200;
const HEIGHT = 750;

/** Screenshot of a project, opening larger in a modal dialog (closed with Escape, its button or a click outside it) */
export default function ProjectScreenshot({ src, alt, enlargeLabel, closeLabel }: Readonly<ProjectScreenshotProps>) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const close = () => dialogRef.current?.close();

  // A click on the backdrop reaches the dialog itself, a click on its content reaches a child
  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      close();
    }
  };

  return (
    <>
      <button
        type="button"
        className="repository-screenshot"
        aria-label={enlargeLabel}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <img src={src} alt={alt} width={WIDTH} height={HEIGHT} loading="lazy" />
        <ZoomInOutlined className="screenshot-zoom-icon" aria-hidden />
      </button>

      <dialog ref={dialogRef} className="screenshot-dialog" aria-label={alt} onClick={closeOnBackdropClick}>
        <img src={src} alt={alt} width={WIDTH} height={HEIGHT} />
        <button type="button" className="screenshot-dialog-close" aria-label={closeLabel} onClick={close}>
          <CloseOutlined aria-hidden />
        </button>
      </dialog>
    </>
  );
}
