import type { Result } from "axe-core";

// Every page, in French and in English, plus the blog posts and the 404 page
const PAGES = [
  "/",
  "/cv",
  "/blog",
  "/blog/gerer-les-dependances-dun-projet-logiciel-facilement-avec-renovate",
  "/blog/github-advanced-security-des-outils-automatises-pour-securiser-vos-projets",
  "/projets",
  "/contact",
  "/en",
  "/en/cv",
  "/404"
];
const THEMES = ["light", "dark"] as const;

// WCAG 2.2 levels A and AA
const AXE_OPTIONS = {
  runOnly: { type: "tag" as const, values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }
};

/** Prints each violation and the elements concerned in the terminal, the error only giving their number */
function logViolations(violations: Result[]) {
  cy.task(
    "table",
    violations.map(({ id, impact, help, nodes }) => ({
      rule: id,
      impact,
      help,
      elements: nodes.map((node) => node.target.join(" ")).join(", ")
    }))
  );
}

describe("Accessibility tests", () => {
  for (const theme of THEMES) {
    for (const page of PAGES) {
      it(`Should have no accessibility violation on ${page} in the ${theme} theme`, () => {
        cy.visit(page, {
          failOnStatusCode: page !== "/404",
          onBeforeLoad: (window) => window.localStorage.setItem("theme", theme)
        });
        cy.get("html").should(theme === "dark" ? "have.class" : "not.have.class", "dark-mode");
        // Waits for the content to be shown, as it fades in
        cy.get("#site-content").should("have.css", "opacity", "1");
        cy.injectAxe();
        cy.checkA11y(undefined, AXE_OPTIONS, logViolations);
      });
    }
  }
});
