"use client";

import { useEffect, useSyncExternalStore } from "react";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import type { Locale } from "~/data/SiteData";
import { t } from "~/utils/i18n";
import {
  applyTheme,
  getActiveTheme,
  getPreferredTheme,
  subscribeToTheme,
  toggleTheme,
  watchSystemTheme
} from "~/utils/theme";

const isDarkThemeActive = () => getActiveTheme() === "dark";

/**
 * Light/dark switch. Its look follows the theme class of <html> in CSS, so it is right before hydration and the server
 * HTML does not depend on the theme; only aria-checked is updated from the client.
 */
export default function ThemeToggle({ locale }: { locale: Locale }) {
  const isDark = useSyncExternalStore(subscribeToTheme, isDarkThemeActive, () => false);

  useEffect(() => {
    // Re-applied on mount: the class set by the inline script is lost if React re-creates <html> on the client
    applyTheme(getPreferredTheme());
    return watchSystemTheme();
  }, []);

  const label = t("THEME.TOGGLE", locale);

  return (
    <button
      id="theme-toggle"
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      <span id="theme-toggle-thumb" />
      <LightModeOutlined id="theme-toggle-light" />
      <DarkModeOutlined id="theme-toggle-dark" />
    </button>
  );
}
