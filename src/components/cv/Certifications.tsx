import ResponsiveImg from "~/components/ui/ResponsiveImg";
import { certificationsData } from "~/data/CertificationData";
import type { Locale } from "~/data/SiteData";
import { classNames } from "~/utils/classNames";
import { formatDate, toIsoDate } from "~/utils/date";
import { t } from "~/utils/i18n";

/** One card per organization: its logo and name, then each certification with its badge and date */
export default function Certifications({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <div id="certifications-list">
      <h2>Certifications</h2>

      <div className="certification-groups">
        {certificationsData.map(({ organization, certifications }) => (
          <section key={organization.name} className="certification-group" aria-label={organization.name}>
            <header>
              <a
                className="certification-organization"
                href={organization.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ResponsiveImg
                  className={organization.whiteLogo ? "white-logo" : undefined}
                  src={organization.logoPath}
                  sizes="9rem"
                  alt=""
                />
                <h3 className={organization.wordmark ? "visually-hidden" : undefined}>{organization.name}</h3>
              </a>
              <span className="certification-count">{certifications.length}</span>
            </header>

            <ul>
              {certifications.map(({ name, date, badgeLink, imagePath, landscape }) => (
                <li key={name}>
                  <a
                    className={classNames("certification", landscape && "landscape")}
                    href={badgeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ResponsiveImg
                      src={imagePath}
                      sizes={landscape ? "24rem" : "5rem"}
                      alt=""
                      width={landscape ? 384 : 80}
                      height={landscape ? 230 : 80}
                    />
                    <span className="certification-name">{t(name, locale)}</span>
                    <time dateTime={toIsoDate(date)}>{formatDate(date, locale)}</time>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
