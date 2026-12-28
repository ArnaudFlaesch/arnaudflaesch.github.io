export type IProjectData = {
  name: string;
  description: string;
  /** Languages, frameworks and tools of the repository, by their name in SkillsData (a name without a logo is shown alone) */
  skills: string[];
};

// Kept in sync with each repository: package.json or build.gradle.kts, Dockerfile and CI workflows.
export const projectsInfo: IProjectData[] = [
  {
    name: "Dash-Web",
    description: "DASH.WEB.PROJECT.DESCRIPTION",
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
    skills: ["Angular", "Typescript", "Sass", "Chart.js", "Vitest", "Cypress", "Github Actions", "Sonarcloud"]
  },
  {
    name: "arnaudflaesch.github.io",
    description: "PORTFOLIO.PROJECT.DESCRIPTION",
    skills: ["ReactJS", "Next.js", "Typescript", "Sass", "Cypress", "Github Actions", "Sonarcloud"]
  }
];
