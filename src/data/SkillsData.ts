import type { ISkill } from "~/model/ISkill";

const frontendSkills: ISkill[] = [
  { name: "Angular", path: "angular2" },
  { name: "ReactJS", extension: "png" },
  { name: "Next.js", path: "nextjs" },
  { name: "Sass" },
  { name: "Jest" },
  { name: "Vitest" },
  { name: "JQuery", extension: "png" },
  { name: "Javascript" },
  { name: "Typescript" },
  { name: "Cypress", extension: "png" },
  { name: "Nuxt", extension: "png" },
  { name: "Vue.js", path: "vuejs", extension: "png" },
  { name: "Gatsby" },
  { name: "Chart.js", path: "chartjs" },
  { name: "HTML", extension: "png" },
  { name: "CSS", extension: "png" },
  { name: "TailwindCSS", extension: "png" },
  { name: "OpenLayers" }
];

const backendSkills: ISkill[] = [
  { name: "Java", extension: "png" },
  { name: "Kotlin" },
  { name: "Spring Boot", path: "spring" },
  { name: "JUnit", extension: "png" },
  { name: "Gradle", extension: "png" },
  { name: "PHP" },
  { name: "SQL" },
  { name: "Struts" },
  { name: "Struts 2", path: "struts" },
  { name: "JSF 2", path: "jsf" },
  { name: "Vaadin" },
  { name: "Liferay" }
];

const toolsSkills: ISkill[] = [
  { name: "Docker" },
  { name: "Git" },
  { name: "GitHub", extension: "png" },
  { name: "Github Actions", extension: "png", path: "github-actions" },
  { name: "Jenkins" },
  { name: "Google Cloud", path: "google-cloud", extension: "png" },
  { name: "Heroku" },
  { name: "GraphQL", extension: "png" },
  { name: "MySQL", extension: "png" },
  { name: "PostgreSQL" },
  { name: "MongoDB", extension: "png" },
  { name: "Scrum", extension: "png" },
  { name: "Node.js", path: "nodejs" },
  { name: "Linux", extension: "png" },
  { name: "Snyk" },
  { name: "Sonarcloud", extension: "png" },
  { name: "Tomcat" },
  { name: "Kafka" },
  { name: "Kubernetes" },
  { name: "Helm" }
];

export const skills: { label: string; skills: ISkill[] }[] = [
  { label: "Frontend", skills: frontendSkills },
  { label: "Backend", skills: backendSkills },
  { label: "TOOLS", skills: toolsSkills }
];

/** The skill with this name and the category holding its icon, if a logo is available for it. */
export function findSkill(name: string): { category: string; skill: ISkill } | undefined {
  for (const { label, skills: categorySkills } of skills) {
    const skill = categorySkills.find((candidate) => candidate.name === name);
    if (skill) {
      return { category: label, skill };
    }
  }
  return undefined;
}
