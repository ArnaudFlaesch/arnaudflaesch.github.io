import Link from "next/link";
import ImageTooltip from "~/components/ui/ImageTooltip";
import ResponsiveImg from "~/components/ui/ResponsiveImg";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import BusinessCenterOutlined from "@mui/icons-material/BusinessCenterOutlined";
import { profileSocialLinks } from "~/data/ProfileSocialsData";
import { city, company, fullName, jobName, type Locale } from "~/data/SiteData";
import { getLocalePath, t } from "~/utils/i18n";

// The avatar is the largest image at the top of the pages, loaded first; on blog posts, the illustration is
export default function SiteProfile({ locale, isBlogPost }: Readonly<{ locale: Locale; isBlogPost: boolean }>) {
  return (
    <div id="profile-bio">
      <Link id="avatar-link" href={getLocalePath("/", locale)}>
        <ResponsiveImg
          id="bio-avatar"
          src="/profile-picture.jpg"
          sizes="(min-width: 900px) 105px, 4rem"
          alt={fullName}
          width={105}
          height={100}
          fetchPriority={isBlogPost ? undefined : "high"}
        />
      </Link>
      <div id="profile">
        <div id="profile-info">
          <div>
            <BusinessCenterOutlined className="profile-icon" />
            <span>
              {t(jobName, locale)}
              <br />
              {t("AT", locale)}
              {company}
            </span>
          </div>
          <div>
            <PlaceOutlined className="profile-icon" />
            <span>{city}</span>
          </div>
        </div>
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
