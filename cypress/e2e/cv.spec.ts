import { checkSeo } from "../support/seo";

describe("CV page tests", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.get("#portfolio-header #url-list > a").contains("CV").click();
  });

  it("Should display the CV page", () => {
    // Download CV
    const cvFilename = "Curriculum Vitae Arnaud Flaesch.pdf";
    cy.readFile(`${Cypress.config("downloadsFolder")}/${cvFilename}`).should("not.exist");
    cy.get("#cv-download-button").should("have.text", "Télécharger mon CV");
    cy.get("#cv-download-button").click();
    cy.readFile(`${Cypress.config("downloadsFolder")}/${cvFilename}`);

    const blockTitles = [
      "Développeur d'applications",
      "Développeur backend Java",
      "Développeur fullstack",
      "Développeur fullstack",
      "Développeur Java",
      "Développeur Web",
      "Développeur Java",
      "Développeur Java / JS",
      "Mastère Architecture des Logiciels",
      "Bachelor Architecture des Logiciels",
      "Brevet de Technicien Supérieur",
      "Licence Mathématiques - Informatique",
      "Baccalauréat Économique et Social",
      "Frontend",
      "Backend",
      "Tests",
      "Versionnage & CI/CD",
      "Cloud & conteneurs",
      "Qualité & sécurité",
      "IA",
      "Course à pieds",
      "Bénévolat",
      "Voyages"
    ];
    // Section blocks, without the organizations of the certifications
    cy.get("h3:not(.certification-organization h3)").should("have.length", blockTitles.length);
    cy.get("h3:not(.certification-organization h3)").each((blockTitle, index) => {
      expect(blockTitle.text()).to.eq(blockTitles[index]);
    });

    // Bullet points of the job descriptions are rendered as lists
    cy.get("#job-list .job-bullets li").should("have.length.greaterThan", 0);

    // Education entries show their languages and tools
    cy.get("#formation-list .job-skills").first().should("contain.text", "Java");

    // Every skill pill has a logo that loads
    cy.get("#cv-page .tech-pill").each((pill) => {
      cy.wrap(pill)
        .find("img")
        .should(($img) => expect(($img[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0));
    });

    checkSeo({
      title: "Curriculum Vitae | Arnaud Flaesch - Développeur d'applications",
      description:
        "Le détail de mon parcours professionnel et scolaire, ainsi que mes compétences techniques et centres d'intérêts.",
      path: "/cv"
    });

    cy.switchLanguage();
    checkSeo({
      title: "Resume | Arnaud Flaesch - Software developer",
      description: "My detailed working experience and education, as well as my technical skills and hobbies.",
      path: "/en/cv",
      locale: "en"
    });
  });
});
