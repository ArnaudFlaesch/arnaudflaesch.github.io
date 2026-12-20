import type { ISkill } from "~/model/ISkill";

const frontendSkills: ISkill[] = [
  { name: "Angular", path: "angular2" },
  { name: "ReactJS", extension: "png" },
  { name: "Sass" },
  { name: "Jest" },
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
  { name: "TailwindCSS", extension: "png" }
];

const backendSkills: ISkill[] = [
  { name: "Java", extension: "png" },
  { name: "Kotlin" },
  { name: "Spring Boot", path: "spring" },
  { name: "JUnit", extension: "png" },
  { name: "Gradle", extension: "png" }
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
  { name: "Sonarcloud", extension: "png" }
];

export const skills: { label: string; skills: ISkill[] }[] = [
  { label: "Frontend", skills: frontendSkills },
  { label: "Backend", skills: backendSkills },
  { label: "TOOLS", skills: toolsSkills }
];

// Technologies of past experiences only: they have a logo but are not listed in the CV skills
const experienceOnlySkills = {
  label: "Experience",
  skills: [
    { name: "PHP", path: "php" },
    { name: "SQL", path: "sql" },
    { name: "Tomcat", path: "tomcat" },
    { name: "Kafka", path: "kafka" },
    { name: "Struts", path: "struts" },
    { name: "Struts 2", path: "struts" },
    { name: "OpenLayers", path: "openlayers" },
    { name: "JSF 2", path: "jsf" },
    { name: "Vaadin", path: "vaadin" },
    { name: "Liferay", path: "liferay" },
    { name: "Kubernetes", path: "kubernetes" },
    { name: "Helm", path: "helm" }
  ]
};

/** The skill with this name and the category holding its icon, if a logo is available for it. */
export function findSkill(name: string): { category: string; skill: ISkill } | undefined {
  for (const { label, skills: categorySkills } of [...skills, experienceOnlySkills]) {
    const skill = categorySkills.find((candidate) => candidate.name === name);
    if (skill) {
      return { category: label, skill };
    }
  }
  return undefined;
}
