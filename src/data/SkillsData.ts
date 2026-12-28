import type { ISkill } from "~/model/ISkill";

const frontendSkills: ISkill[] = [
  { name: "Angular", path: "angular2" },
  { name: "Typescript", extension: "png" },
  { name: "Javascript", extension: "png" },
  { name: "Sass", extension: "png" },
  { name: "HTML", extension: "png" },
  { name: "CSS", extension: "png" },
  { name: "Chart.js", path: "chartjs", extension: "png" },
  { name: "OpenLayers" },
  { name: "ReactJS", extension: "png" },
  { name: "Next.js", path: "nextjs" },
  { name: "Material UI" }
];

const backendSkills: ISkill[] = [
  { name: "Spring Boot", path: "spring", extension: "png" },
  { name: "Kotlin", extension: "png" },
  { name: "Java", extension: "png" },
  { name: "PostgreSQL", extension: "png" },
  { name: "Gradle", extension: "png" },
  { name: "Maven", extension: "png" }
];

const testSkills: ISkill[] = [
  { name: "Cypress", extension: "png" },
  { name: "Vitest", extension: "png" },
  { name: "JUnit", extension: "png" },
  { name: "REST Assured" },
  { name: "Jest", extension: "png" }
];

const toolsSkills: ISkill[] = [
  { name: "Git", extension: "png" },
  { name: "GitHub", extension: "png" },
  { name: "GitLab", extension: "png" },
  { name: "Github Actions", extension: "png", path: "github-actions" },
  { name: "Docker", extension: "png" },
  { name: "Kubernetes", extension: "png" },
  { name: "Helm", extension: "png" },
  { name: "Sonarcloud", extension: "png" },
  { name: "Codacy", extension: "png" },
  { name: "Codecov", extension: "png" },
  { name: "Renovate", extension: "png" },
  { name: "Jenkins", extension: "png" },
  { name: "Google Cloud", path: "google-cloud", extension: "png" },
  { name: "Snyk", extension: "png" },
  { name: "Linux", extension: "png" },
  { name: "Scrum", extension: "png" },
  { name: "Node.js", path: "nodejs", extension: "png" },
  { name: "MySQL", extension: "png" },
  { name: "GraphQL", extension: "png" }
];

const aiSkills: ISkill[] = [
  { name: "Claude Code", path: "claude", extension: "png" },
  { name: "GitHub Copilot", extension: "png" }
];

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
      { name: "PHP", extension: "png" },
      { name: "Struts", extension: "png" },
      { name: "Struts 2", path: "struts", extension: "png" },
      { name: "JSF 2", path: "jsf" },
      { name: "Vaadin", extension: "png" },
      { name: "Liferay", extension: "png" },
      { name: "C" },
      { name: "C++", path: "cplusplus" },
      { name: "C#", path: "csharp" },
      { name: "Python", extension: "png" },
      { name: "OCaml", extension: "png" },
      { name: "Elm" },
      { name: "Android", extension: "png" },
      { name: "Swift", extension: "png" },
      { name: "UML" }
    ]
  },
  {
    label: "TOOLS",
    skills: [
      { name: "Tomcat", extension: "png" },
      { name: "Kafka", extension: "png" },
      { name: "MongoDB", extension: "png" }
    ]
  }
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
