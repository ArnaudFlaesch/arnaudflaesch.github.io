import ImageTooltip from "~/components/ImageTooltip";
import TechPill from "~/components/TechPill";
import type { IProjectData } from "~/data/ProjectsData";
import type { Locale } from "~/data/SiteData";
import type { IRepository } from "~/model/IRepository";
import { t } from "~/utils/i18n";

const percentFormat = (locale: Locale) => new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });

interface RepositoryWidgetProps {
  project: IProjectData;
  repository: IRepository;
  locale: Locale;
}

export default function RepositoryWidget({ project, repository, locale }: RepositoryWidgetProps) {
  const { name, url, languages } = repository;
  const edges = languages.edges.toSorted((a, b) => b.size - a.size);
  const totalSize = languages.totalSize || 1;

  return (
    <div className="repository-widget-container">
      <div className="repository-widget-title">
        <h3>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        </h3>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <ImageTooltip
            title={t("GITHUB.LINK", locale)}
            src="/icons/tools/github.png"
            width={40}
            height={40}
            alt={t("GITHUB.LINK", locale)}
          />
        </a>
      </div>

      <div>{t(project.description, locale)}</div>

      <div className="technical-stack">
        <div>{t("TECHNICAL.STACK", locale)} :</div>
        <div className="repository-icons tech-pill-list">
          {project.repoIcons.map((icon) => (
            <TechPill key={icon.name} category={icon.label} skill={icon} />
          ))}
        </div>

        <div>{t("LANGUAGES.USED", locale)} :</div>
        <div className="languages-container">
          {edges.map(({ node, size }) => (
            <div
              key={node.name}
              className="language-edge"
              title={node.name}
              style={{ backgroundColor: node.color, width: `${(size / totalSize) * 100}%` }}
            />
          ))}
        </div>
        <ul className="language-legend">
          {edges.map(({ node, size }) => (
            <li key={node.name}>
              <span className="language-dot" style={{ backgroundColor: node.color }} />
              {node.name}
              <span className="language-share">{percentFormat(locale).format(size / totalSize)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
