export type IProjectData = {
  name: string;
  description: string;
  /** Languages, frameworks and tools of the repository, by their name in SkillsData (a name without a logo is shown alone) */
  skills: string[];
  /** Screenshot of the application (or of its API documentation), under /projects */
  screenshot: string;
};

// Kept in sync with each repository: package.json or build.gradle.kts, Dockerfile and CI workflows.
export const projectsInfo: IProjectData[] = [
  {
    name: "Dash-Web",
    description: "DASH.WEB.PROJECT.DESCRIPTION",
    screenshot: "/projects/dash-web.webp",
    skills: [
      "Angular",
      "Typescript",
      "Sass",
      "Chart.js",
      "OpenLayers",
      "Vitest",
      "Cypress",
      "Github Actions",
      "Sonarcloud"
    ]
  },
  {
    name: "Dash-WebServices",
    description: "DASH.WEBSERVICES.PROJECT.DESCRIPTION",
    screenshot: "/projects/dash-webservices.webp",
    skills: [
      "Kotlin",
      "Spring Boot",
      "Gradle",
      "JUnit",
      "PostgreSQL",
      "Docker",
      "Google Cloud",
      "Github Actions",
      "Snyk",
      "Sonarcloud"
    ]
  },
  {
    name: "CashManager",
    description: "CASHMANAGER.PROJECT.DESCRIPTION",
    screenshot: "/projects/cashmanager.webp",
    skills: ["Angular", "Typescript", "Sass", "Chart.js", "Vitest", "Cypress", "Github Actions", "Sonarcloud"]
  },
  {
    name: "arnaudflaesch.github.io",
    description: "PORTFOLIO.PROJECT.DESCRIPTION",
    screenshot: "/projects/arnaudflaesch.github.io.webp",
    skills: ["ReactJS", "Next.js", "Typescript", "Sass", "Cypress", "Github Actions", "Sonarcloud"]
  }
];
