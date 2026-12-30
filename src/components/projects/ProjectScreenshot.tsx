"use client";

import ZoomInOutlined from "@mui/icons-material/ZoomInOutlined";
import { useRef } from "react";
import ImageDialog from "~/components/ui/ImageDialog";

interface ProjectScreenshotProps {
  src: string;
  alt: string;
  /** Label of the button opening the enlarged screenshot */
  enlargeLabel: string;
  closeLabel: string;
}

const WIDTH = 1200;
const HEIGHT = 750;

/** Screenshot of a project, opening larger in a modal dialog */
export default function ProjectScreenshot({ src, alt, enlargeLabel, closeLabel }: Readonly<ProjectScreenshotProps>) {
  const dialogRef = useRef<HTMLDialogElement>(null);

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

      <ImageDialog ref={dialogRef} src={src} alt={alt} closeLabel={closeLabel} width={WIDTH} height={HEIGHT} />
    </>
  );
}
