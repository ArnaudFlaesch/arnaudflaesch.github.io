export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
// Must match the class written by the in-theme(dark) mixin (src/styles/_mixins.scss)
const DARK_MODE_CLASS = "dark-mode";
const DARK_SCHEME_QUERY = "(prefers-color-scheme: dark)";

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

function getStoredTheme(): Theme | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  return isTheme(stored) ? stored : null;
}

function getSystemTheme(): Theme {
  return window.matchMedia(DARK_SCHEME_QUERY).matches ? "dark" : "light";
}

export function getActiveTheme(): Theme {
  return document.documentElement.classList.contains(DARK_MODE_CLASS) ? "dark" : "light";
}

/** The visitor's choice if any, otherwise the system preference. */
export function getPreferredTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

export function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle(DARK_MODE_CLASS, theme === "dark");
}

/** Switches to the other theme and remembers it as the visitor's choice. */
export function toggleTheme(): void {
  const theme: Theme = getActiveTheme() === "dark" ? "light" : "dark";
  applyTheme(theme);
  localStorage.setItem(STORAGE_KEY, theme);
}

/** Follows system theme changes as long as the visitor has not picked a theme. Returns the unsubscribe function. */
export function watchSystemTheme(): () => void {
  const media = window.matchMedia(DARK_SCHEME_QUERY);
  const onChange = () => {
    if (!getStoredTheme()) {
      applyTheme(getSystemTheme());
    }
  };
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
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
