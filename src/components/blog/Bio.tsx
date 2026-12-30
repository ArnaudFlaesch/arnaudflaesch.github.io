import ImageTooltip from "~/components/ui/ImageTooltip";
import ResponsiveImg from "~/components/ui/ResponsiveImg";
import { profileSocialLinks } from "~/data/ProfileSocialsData";
import { defaultImageUrl, fullName, type Locale } from "~/data/SiteData";
import { t } from "~/utils/i18n";

const BIO_SOCIAL_LINKS = profileSocialLinks.filter(({ name }) => name === "LinkedIn" || name === "GitHub");

export default function Bio({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <div className="author-bio">
      <ResponsiveImg
        className="bio-avatar"
        width={100}
        height={100}
        src={defaultImageUrl}
        sizes="4.5rem"
        alt={fullName}
      />
      <span>
        {t("WRITTEN.BY", locale)} <strong>{fullName}</strong>
      </span>
      <div className="author-socials">
        {BIO_SOCIAL_LINKS.map(({ name, link, imgPath }) => (
          <a key={name} href={link} target="_blank" rel="noopener noreferrer">
            <ImageTooltip title={name} src={imgPath} alt={name.toLowerCase()} width={32} height={32} />
          </a>
        ))}
      </div>
    </div>
  );
}
