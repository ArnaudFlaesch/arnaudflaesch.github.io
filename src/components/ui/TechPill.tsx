import { findSkill } from "~/data/SkillsData";
import type { ISkill } from "~/model/ISkill";
import { getIconPath } from "~/utils/icons";

/**
 * A language or tool: its logo and its name in a pill. The logo is decorative, the name is the label.
 * Without a category (no logo available), only the name is shown.
 */
export default function TechPill({ category, skill }: Readonly<{ category?: string; skill: ISkill }>) {
  return (
    <span className="tech-pill">
      {category && <img src={getIconPath(category, skill)} width={20} height={20} alt="" />}
      {skill.name}
    </span>
  );
}

/** The pill of a skill given by its name, with its logo when the skills section knows it. */
export function SkillPill({ name }: Readonly<{ name: string }>) {
  const known = findSkill(name);
  return <TechPill category={known?.category} skill={known?.skill ?? { name }} />;
}
