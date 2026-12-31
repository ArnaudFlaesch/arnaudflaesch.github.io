"use client";

import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { type ReactNode, useState } from "react";
import { classNames } from "~/utils/classNames";

interface ExpandableListProps {
  items: ReactNode[];
  initialCount: number;
  showMoreLabel: string;
  showLessLabel: string;
}

/**
 * Shows the first `initialCount` items; the others stay in the DOM but hidden until expanded.
 * The button points down and is tinted while there is more to show, then points up as a plain outline.
 */
export default function ExpandableList({
  items,
  initialCount,
  showMoreLabel,
  showLessLabel
}: Readonly<ExpandableListProps>) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {items.map((item, index) => (
        <div key={index} hidden={!isExpanded && index >= initialCount}>
          {item}
        </div>
      ))}
      <button
        type="button"
        className={classNames("cv-button", isExpanded && "expanded")}
        aria-expanded={isExpanded}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        {isExpanded ? (
          <ExpandLess className="button-icon" aria-hidden />
        ) : (
          <ExpandMore className="button-icon" aria-hidden />
        )}
        {isExpanded ? showLessLabel : showMoreLabel}
      </button>
    </>
  );
}
