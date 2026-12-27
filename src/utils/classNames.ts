/** Joins the given class names, skipping falsy ones: classNames("cv-button", isExpanded && "expanded") */
export function classNames(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(" ");
}
