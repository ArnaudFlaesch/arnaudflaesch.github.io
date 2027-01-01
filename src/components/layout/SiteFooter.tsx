import { Fragment } from "react";

import type { Locale } from "~/data/SiteData";
import { t } from "~/utils/i18n";

/** Sources of the icons used on the site, credited in the footer */
const iconCredits = [
  { name: "Icons8", link: "https://icons8.com/" },
  { name: "Material Icons", link: "https://mui.com/material-ui/material-icons/" },
  { name: "Devicon", link: "https://devicon.dev/" },
  { name: "Simple Icons", link: "https://simpleicons.org/" },
  { name: "Apache Struts", link: "https://struts.apache.org/" }
];

export default function SiteFooter({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <footer>
      <span>
        © {process.env.BUILD_YEAR}, {t("DEVELOPED.WITH", locale)} <a href="https://nextjs.org/">Next.js</a>.{" "}
        {t("ICONS.BY", locale)} :{" "}
        {iconCredits.map(({ name, link }, index) => (
          <Fragment key={name}>
            {index > 0 && (index === iconCredits.length - 1 ? ` ${t("AND", locale)} ` : ", ")}
            <a href={link}>{name}</a>
          </Fragment>
        ))}
        . {t("LOGOS.CREDIT", locale)}
      </span>
    </footer>
  );
}
