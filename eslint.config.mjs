// @ts-check
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import pluginCypress from "eslint-plugin-cypress";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores([
    ".lighthouseci",
    ".next",
    "build",
    "coverage",
    "cypress/downloads",
    "cypress/reports",
    "cypress/results",
    "out",
    "next-env.d.ts"
  ]),

  {
    name: "portfolio/linter-options",
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error"
    }
  },

  // JavaScript & TypeScript: shared base
  {
    name: "portfolio/javascript",
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }
    }
  },

  // TypeScript
  {
    name: "portfolio/typescript",
    files: ["**/*.{ts,mts,cts,tsx}"],
    extends: [tseslint.configs.recommended]
  },

  // Next.js and React (Core Web Vitals)
  {
    name: "portfolio/next",
    extends: [nextVitals],
    rules: {
      // The site is a static export for GitHub Pages, where next/image cannot optimize images
      "@next/next/no-img-element": "off"
    }
  },

  // Cypress end-to-end tests
  {
    name: "portfolio/cypress",
    files: ["cypress/**/*.ts"],
    extends: [pluginCypress.configs.recommended]
  },

  // Must stay last: turns off rules conflicting with Prettier
  eslintConfigPrettier
]);
