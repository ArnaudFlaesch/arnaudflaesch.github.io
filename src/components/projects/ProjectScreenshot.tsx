"use client";

import ZoomInOutlined from "@mui/icons-material/ZoomInOutlined";
import { useRef } from "react";
import ImageDialog from "~/components/ui/ImageDialog";
import ResponsiveImg from "~/components/ui/ResponsiveImg";

interface ProjectScreenshotProps {
  src: string;
  alt: string;
  /** Label of the button opening the enlarged screenshot */
  enlargeLabel: string;
  closeLabel: string;
}

const WIDTH = 1200;
const HEIGHT = 750;
// Full width below md, about 450 px in the two columns from md
const SIZES = "(min-width: 900px) 450px, 100vw";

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
        <ResponsiveImg src={src} sizes={SIZES} alt={alt} width={WIDTH} height={HEIGHT} loading="lazy" />
        <ZoomInOutlined className="screenshot-zoom-icon" aria-hidden />
      </button>

      <ImageDialog ref={dialogRef} src={src} alt={alt} closeLabel={closeLabel} width={WIDTH} height={HEIGHT} />
    </>
  );
}
