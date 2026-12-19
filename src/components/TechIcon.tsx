import ImageTooltip from "~/components/ImageTooltip";
import type { ISkill } from "~/model/ISkill";
import { getIconPath } from "~/utils/icons";

export default function TechIcon({ category, skill }: { category: string; skill: ISkill }) {
  return (
    <ImageTooltip
      title={skill.name}
      className="tech-icon"
      src={getIconPath(category, skill)}
      width={40}
      height={40}
      alt={skill.name}
    />
  );
}
