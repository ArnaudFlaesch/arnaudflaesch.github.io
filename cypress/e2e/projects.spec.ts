import { checkSeo } from "../support/seo";

describe("Projects page tests", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.get("#portfolio-header #url-list > a").contains("Projets").click();
  });

  it("Should display each project with its stack and languages", () => {
    cy.get(".repository-widget-container").should("have.length", 4);
    cy.get(".repository-widget-container").each((project) => {
      cy.wrap(project).find(".tech-pill img").should("have.length.greaterThan", 0);
      cy.wrap(project).find(".language-legend li").should("have.length.greaterThan", 0);
    });
    cy.get(".repository-widget-container").first().should("contain.text", "Vitest");
  });

  it("Projects SEO test", () => {
    checkSeo({
      title: "Projets personnels | Arnaud Flaesch - Développeur d'applications",
      description: "Les projets personnels sur lesquels je travaille.",
      path: "/projets"
    });

    cy.switchLanguage();
    checkSeo({
      title: "Personal projects | Arnaud Flaesch - Software developer",
      description: "Personal projects that I work on.",
      path: "/en/projets",
      locale: "en"
    });
  });
});
