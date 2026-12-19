import Link from "next/link";
import ImageTooltip from "~/components/ImageTooltip";
import { profileSocialLinks } from "~/data/ProfileSocialsData";
import { city, company, fullName, jobName, type Locale } from "~/data/SiteData";
import { getLocalePath, t } from "~/utils/i18n";

export default function SiteProfile({ locale }: { locale: Locale }) {
  const profile = { job: t(jobName, locale), company, city };

  return (
    <div id="profile-bio">
      <Link id="avatar-link" href={getLocalePath("/", locale)}>
        <img id="bio-avatar" src="/profile-picture.jpg" alt={fullName} width={105} height={100} />
      </Link>
      <div id="profile">
        {/* The profile as a JSON object */}
        <pre id="profile-info">
          <code>
            {"{"}
            {Object.entries(profile).map(([key, value], index, entries) => (
              <span key={key} className="json-entry">
                <span className="json-key">&quot;{key}&quot;</span>:{" "}
                <span className="json-string">&quot;{value}&quot;</span>
                {index < entries.length - 1 && ","}
              </span>
            ))}
            {"}"}
          </code>
        </pre>
        <div id="social-links">
          {profileSocialLinks.map(({ name, link, imgPath, labelI18nCode }) => (
            <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="social-link">
              <ImageTooltip title={name} src={imgPath} width={35} height={35} alt={name.toLowerCase()} />
              <span>{t(labelI18nCode, locale)}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
