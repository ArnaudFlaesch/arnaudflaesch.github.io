import type { ISkill } from "~/model/ISkill";

const frontendSkills: ISkill[] = [
  { name: "Angular", path: "angular2" },
  { name: "Typescript" },
  { name: "Javascript" },
  { name: "Sass" },
  { name: "HTML", extension: "png" },
  { name: "CSS", extension: "png" },
  { name: "Chart.js", path: "chartjs" },
  { name: "OpenLayers" },
  { name: "ReactJS", extension: "png" },
  { name: "Next.js", path: "nextjs" },
  { name: "Material UI" }
];

const backendSkills: ISkill[] = [
  { name: "Spring Boot", path: "spring" },
  { name: "Kotlin" },
  { name: "Java", extension: "png" },
  { name: "PostgreSQL" },
  { name: "Gradle", extension: "png" },
  { name: "Maven" }
];

const testSkills: ISkill[] = [
  { name: "Cypress", extension: "png" },
  { name: "Vitest" },
  { name: "JUnit", extension: "png" },
  { name: "REST Assured" },
  { name: "Jest" }
];

const toolsSkills: ISkill[] = [
  { name: "Git" },
  { name: "GitHub", extension: "png" },
  { name: "GitLab" },
  { name: "Github Actions", extension: "png", path: "github-actions" },
  { name: "Docker" },
  { name: "Kubernetes" },
  { name: "Helm" },
  { name: "Sonarcloud", extension: "png" },
  { name: "Codacy" },
  { name: "Codecov" },
  { name: "Renovate" },
  { name: "Jenkins" },
  { name: "Google Cloud", path: "google-cloud", extension: "png" },
  { name: "Snyk" },
  { name: "Linux", extension: "png" },
  { name: "Scrum", extension: "png" },
  { name: "Node.js", path: "nodejs" },
  { name: "MySQL", extension: "png" },
  { name: "GraphQL", extension: "png" }
];

const aiSkills: ISkill[] = [{ name: "Claude Code", path: "claude" }, { name: "GitHub Copilot" }];

export const skills: { label: string; skills: ISkill[] }[] = [
  { label: "Frontend", skills: frontendSkills },
  { label: "Backend", skills: backendSkills },
  { label: "Tests", skills: testSkills },
  { label: "TOOLS", skills: toolsSkills },
  { label: "AI", skills: aiSkills }
];

// Skills of past experiences and education that keep their logo there, without being listed in the skills section
const unlistedSkills: { label: string; skills: ISkill[] }[] = [
  { label: "Frontend", skills: [{ name: "JQuery", extension: "png" }] },
  {
    label: "Backend",
    skills: [
      { name: "SQL" },
      { name: "PHP" },
      { name: "Struts" },
      { name: "Struts 2", path: "struts" },
      { name: "JSF 2", path: "jsf" },
      { name: "Vaadin" },
      { name: "Liferay" },
      { name: "C" },
      { name: "C++", path: "cplusplus" },
      { name: "C#", path: "csharp" },
      { name: "Python" },
      { name: "OCaml" },
      { name: "Elm" },
      { name: "Android" },
      { name: "Swift" },
      { name: "UML" }
    ]
  },
  { label: "TOOLS", skills: [{ name: "Tomcat" }, { name: "Kafka" }, { name: "MongoDB", extension: "png" }] }
];

/** The skill with this name and the category holding its icon, if a logo is available for it. */
export function findSkill(name: string): { category: string; skill: ISkill } | undefined {
  for (const { label, skills: categorySkills } of [...skills, ...unlistedSkills]) {
    const skill = categorySkills.find((candidate) => candidate.name === name);
    if (skill) {
      return { category: label, skill };
    }
  }
  return undefined;
}
