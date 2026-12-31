import AccountTreeOutlined from "@mui/icons-material/AccountTreeOutlined";
import AutoAwesomeOutlined from "@mui/icons-material/AutoAwesomeOutlined";
import CloudOutlined from "@mui/icons-material/CloudOutlined";
import DnsOutlined from "@mui/icons-material/DnsOutlined";
import ScienceOutlined from "@mui/icons-material/ScienceOutlined";
import VerifiedUserOutlined from "@mui/icons-material/VerifiedUserOutlined";
import WebOutlined from "@mui/icons-material/WebOutlined";
import type { SvgIconComponent } from "@mui/icons-material";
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
  { name: "Gradle" },
  { name: "Maven", extension: "png" },
  { name: "Node.js", path: "nodejs", extension: "png" },
  { name: "MySQL", extension: "png" },
  { name: "GraphQL", extension: "png" }
];

const testSkills: ISkill[] = [
  { name: "Cypress", extension: "png" },
  { name: "Vitest", extension: "png" },
  { name: "JUnit", extension: "png" },
  { name: "REST Assured" },
  { name: "Jest", extension: "png" }
];

const versioningSkills: ISkill[] = [
  { name: "Git", extension: "png" },
  { name: "GitHub", extension: "png" },
  { name: "GitLab", extension: "png" },
  { name: "Github Actions", extension: "png", path: "github-actions" },
  { name: "Jenkins", extension: "png" },
  { name: "Renovate" }
];

const cloudSkills: ISkill[] = [
  { name: "Docker", extension: "png" },
  { name: "Kubernetes", extension: "png" },
  { name: "Helm", extension: "png" },
  { name: "Google Cloud", path: "google-cloud" },
  { name: "Linux", extension: "png" }
];

const qualitySkills: ISkill[] = [
  { name: "Sonarcloud", extension: "png" },
  { name: "Codacy", extension: "png" },
  { name: "Codecov", extension: "png" },
  { name: "Snyk", extension: "png" }
];

const aiSkills: ISkill[] = [
  { name: "Claude Code", path: "claude", extension: "png" },
  { name: "GitHub Copilot", extension: "png" }
];

type SkillCategory = {
  /** Translation key of the category title */
  label: string;
  skills: ISkill[];
  /** Folder of the icons under /icons, the lowercased label by default */
  iconFolder?: string;
  /** Icon shown before the title in the skills section */
  icon?: SvgIconComponent;
};

export const skills: SkillCategory[] = [
  { label: "Frontend", skills: frontendSkills, icon: WebOutlined },
  { label: "Backend", skills: backendSkills, icon: DnsOutlined },
  { label: "Tests", skills: testSkills, icon: ScienceOutlined },
  { label: "VERSIONING.CI", skills: versioningSkills, iconFolder: "tools", icon: AccountTreeOutlined },
  { label: "CLOUD.CONTAINERS", skills: cloudSkills, iconFolder: "tools", icon: CloudOutlined },
  { label: "QUALITY.SECURITY", skills: qualitySkills, iconFolder: "tools", icon: VerifiedUserOutlined },
  { label: "AI", skills: aiSkills, icon: AutoAwesomeOutlined }
];

/** Folder holding the icons of a skill category */
export function getIconFolder({ label, iconFolder }: SkillCategory): string {
  return iconFolder ?? label;
}

// Skills of past experiences and education that keep their logo there, without being listed in the skills section
const unlistedSkills: SkillCategory[] = [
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
    label: "Tools",
    skills: [
      { name: "Tomcat", extension: "png" },
      { name: "Kafka", extension: "png" },
      { name: "MongoDB", extension: "png" },
      { name: "Scrum", extension: "png" },
      { name: "SAFe", path: "safe", extension: "png" }
    ]
  }
];

/** The skill with this name and the category holding its icon, if a logo is available for it. */
export function findSkill(name: string): { category: string; skill: ISkill } | undefined {
  for (const category of [...skills, ...unlistedSkills]) {
    const skill = category.skills.find((candidate) => candidate.name === name);
    if (skill) {
      return { category: getIconFolder(category), skill };
    }
  }
  return undefined;
}
