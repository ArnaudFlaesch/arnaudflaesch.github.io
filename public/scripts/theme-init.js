/*
 * Sets the theme class on <html> before the first paint, so the dark theme never flashes light.
 * Loaded as a blocking script at the start of the <body> of the root layout (src/app/layout.tsx), which passes the
 * settings defined in src/utils/theme.ts as data attributes. Same rules as getPreferredTheme() in that file:
 * the visitor's stored choice if valid, otherwise the system preference.
 */
(function () {
  try {
    // Found by id rather than document.currentScript, which some browsers (Opera Mini) do not support
    var settings = document.getElementById("theme-init-script").dataset;
    // Through document.defaultView (the window): Node-oriented linters take a bare or window.localStorage for
    // Node's experimental Web Storage, while this script only runs in browsers
    var stored = document.defaultView.localStorage.getItem(settings.storageKey);
    var dark = stored === "dark" || (stored !== "light" && window.matchMedia(settings.darkSchemeQuery).matches);
    document.documentElement.classList.toggle(settings.darkModeClass, dark);
  } catch {
    // Storage unavailable (e.g. blocked cookies): keep the default theme, ThemeToggle re-applies it after hydration
  }
})();
