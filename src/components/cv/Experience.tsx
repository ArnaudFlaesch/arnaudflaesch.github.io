import ArrowForward from "@mui/icons-material/ArrowForward";
import DetailBlock from "~/components/cv/DetailBlock";
import ResponsiveImg from "~/components/ui/ResponsiveImg";
import TechPill from "~/components/ui/TechPill";
import type { Locale } from "~/data/SiteData";
import { findSkill } from "~/data/SkillsData";
import type { IExperience } from "~/model/IExperience";
import { formatDate } from "~/utils/date";
import { t } from "~/utils/i18n";

interface ExperienceProps {
  experience: IExperience;
  locale: Locale;
  /** Shows the languages and tools of the experience as pills below its description */
  showSkills?: boolean;
}

const BULLET = "• ";

type DescriptionBlock = { kind: "paragraph"; text: string } | { kind: "list"; items: string[] };

/**
 * Groups the description lines: consecutive lines starting with "• " become a list, the others paragraphs.
 * Empty lines only separate blocks.
 */
function toBlocks(lines: string[]): DescriptionBlock[] {
  const blocks: DescriptionBlock[] = [];
  for (const line of lines) {
    if (line.startsWith(BULLET)) {
      const item = line.slice(BULLET.length);
      const previous = blocks.at(-1);
      if (previous?.kind === "list") {
        previous.items.push(item);
      } else {
        blocks.push({ kind: "list", items: [item] });
      }
    } else if (line.trim()) {
      blocks.push({ kind: "paragraph", text: line });
    }
  }
  return blocks;
}

export default function Experience({ experience, locale, showSkills = false }: Readonly<ExperienceProps>) {
  const { name, logoPath, website, location, dateDebut, dateFin, skills } = experience;
  const title = (locale === "en" && experience.title_en) || experience.title_fr;
  const descriptions = (locale === "en" && experience.description_en) || experience.description_fr;
  const logo = logoPath ? <ResponsiveImg src={logoPath} sizes="160px" alt={name} /> : <h3>{name}</h3>;

  return (
    <DetailBlock
      title={
        <div className="job-content">
          <div className="job-period">
            {formatDate(dateDebut, locale)} <ArrowForward />
            <span>{dateFin ? formatDate(dateFin, locale) : t("TODAY", locale)}</span>
          </div>
          <div className="job-name">
            {website ? (
              <a href={website} target="_blank" rel="noopener noreferrer">
                {logo}
              </a>
            ) : (
              logo
            )}
          </div>
          <div className="job-location">{location}</div>
        </div>
      }
    >
      <div className="job-details-content">
        <h3>{title}</h3>
        <div className="job-description">
          {toBlocks(descriptions).map((block, index) =>
            block.kind === "list" ? (
              <ul key={index} className="job-bullets">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p key={index}>{block.text}</p>
            )
          )}
        </div>
        {showSkills && skills.length > 0 && (
          <div className="tech-pill-list job-skills">
            {skills.map((skillName) => {
              const known = findSkill(skillName);
              return (
                <TechPill key={skillName} category={known?.category} skill={known?.skill ?? { name: skillName }} />
              );
            })}
          </div>
        )}
      </div>
    </DetailBlock>
  );
}
