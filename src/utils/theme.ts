const STORAGE_KEY = "theme";
// Must match the class written by the in-theme(dark) mixin (src/styles/_mixins.scss)
const DARK_MODE_CLASS = "dark-mode";
const DARK_SCHEME_QUERY = "(prefers-color-scheme: dark)";

/** The visitor's stored choice if valid, otherwise the system preference (same rules as public/scripts/theme-init.js) */
function prefersDarkTheme(): boolean {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === "dark" || (stored !== "light" && window.matchMedia(DARK_SCHEME_QUERY).matches);
}

export function isDarkThemeActive(): boolean {
  return document.documentElement.classList.contains(DARK_MODE_CLASS);
}

export function applyPreferredTheme(): void {
  document.documentElement.classList.toggle(DARK_MODE_CLASS, prefersDarkTheme());
}

/** Switches to the other theme and remembers it as the visitor's choice. */
export function toggleTheme(): void {
  const isDark = document.documentElement.classList.toggle(DARK_MODE_CLASS);
  localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
}

/**
 * Follows system theme changes, which only matter while the visitor has not picked a theme.
 * Returns the unsubscribe function.
 */
export function watchSystemTheme(): () => void {
  const media = window.matchMedia(DARK_SCHEME_QUERY);
  media.addEventListener("change", applyPreferredTheme);
  return () => media.removeEventListener("change", applyPreferredTheme);
}

/** Calls `onChange` whenever the theme class of <html> changes. Returns the unsubscribe function. */
export function subscribeToTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/**
 * Script setting the theme class before the first paint (public/scripts/theme-init.js), with the settings it reads
 * from its data attributes, so they are only defined here.
 */
export const THEME_INIT_SCRIPT = {
  id: "theme-init-script", // the script finds its own data attributes with this id
  src: "/scripts/theme-init.js",
  "data-storage-key": STORAGE_KEY,
  "data-dark-mode-class": DARK_MODE_CLASS,
  "data-dark-scheme-query": DARK_SCHEME_QUERY
} as const;
