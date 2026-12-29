import FileDownloadOutlined from "@mui/icons-material/FileDownloadOutlined";

import Certifications from "~/components/cv/Certifications";
import DetailBlock from "~/components/cv/DetailBlock";
import ExpandableList from "~/components/cv/ExpandableList";
import Experience from "~/components/cv/Experience";
import TechPill from "~/components/ui/TechPill";
import { formationData } from "~/data/EducationData";
import { hobbiesList } from "~/data/HobbiesData";
import { DEFAULT_LOCALE, fullName, type Locale } from "~/data/SiteData";
import { getIconFolder, skills } from "~/data/SkillsData";
import { jobData } from "~/data/WorkData";
import { t } from "~/utils/i18n";
import "./cv.scss";

const DEFAULT_NUMBER_OF_JOBS_TO_SHOW = 4;

export default function CvPage({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <div id="cv-page">
      <div id="job-list">
        <div id="jobs-header">
          <h2>{t("WORK.EXPERIENCE", locale)}</h2>
          <a
            id="cv-download-button"
            href={locale === DEFAULT_LOCALE ? "/CV.pdf" : "/Resume.pdf"}
            download={`${t("RESUME", locale)} ${fullName}.pdf`}
          >
            <FileDownloadOutlined className="button-icon" aria-hidden />
            {t("DOWNLOAD.RESUME", locale)}
          </a>
        </div>
        <ExpandableList
          items={jobData.map((job) => (
            <Experience key={job.name} experience={job} locale={locale} showSkills />
          ))}
          initialCount={DEFAULT_NUMBER_OF_JOBS_TO_SHOW}
          showMoreLabel={t("SEE.MORE.EXPERIENCES", locale)}
          showLessLabel={t("SEE.LESS.EXPERIENCES", locale)}
        />
      </div>

      <Certifications locale={locale} />

      <div id="formation-list">
        <h2>{t("EDUCATION", locale)}</h2>
        {formationData.map((formation) => (
          <Experience key={formation.title_fr} experience={formation} locale={locale} showSkills />
        ))}
      </div>

      <div id="skills-list">
        <h2>{t("LANGUAGES.TOOLS", locale)}</h2>
        {skills.map((category) => (
          <DetailBlock
            key={category.label}
            title={
              <h3 className="skill-category-title">
                {category.icon && <category.icon className="skill-category-icon" aria-hidden />}
                {t(category.label, locale)}
              </h3>
            }
          >
            <div className="tech-pill-list">
              {category.skills.map((skill) => (
                <TechPill key={skill.name} category={getIconFolder(category)} skill={skill} />
              ))}
            </div>
          </DetailBlock>
        ))}
      </div>

      <div id="hobbies-list">
        <h2>{t("HOBBIES", locale)}</h2>
        {hobbiesList.map((hobby) => (
          <DetailBlock
            key={hobby.fr.title}
            title={
              <h3 className="hobby-title">
                <hobby.icon className="hobby-icon" aria-hidden />
                {hobby[locale].title}
              </h3>
            }
          >
            {hobby[locale].description}
          </DetailBlock>
        ))}
      </div>
    </div>
  );
}
