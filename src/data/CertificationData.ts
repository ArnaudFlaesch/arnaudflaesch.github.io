import { scrumOrgLink } from "./SiteData";

/** The organization issuing the certifications: the header of its card */
interface ICertificationOrganization {
  name: string;
  link: string;
  logoPath: string;
  /** White logo, darkened in the light theme */
  whiteLogo?: boolean;
  /** The logo already spells the name: the name is only read by screen readers */
  wordmark?: boolean;
}

interface ICertification {
  /** Name or i18n key */
  name: string;
  date: Date;
  badgeLink: string;
  imagePath: string;
  /** Landscape image (a scanned certificate rather than a badge), shown wider */
  landscape?: boolean;
}

export interface ICertificationGroup {
  organization: ICertificationOrganization;
  certifications: ICertification[];
}

const githubActionsBadgeLink = "https://www.credly.com/badges/bcc83162-8396-4e95-b73d-b89ad2658027";
const githubAdvancedSecurityBadgeLink = "https://www.credly.com/badges/a20775eb-8713-4013-b0fe-d5e359a543e8";
const githubFoundationsBadgeLink = "https://www.credly.com/badges/85ef131c-c299-4bd5-aa55-77141c16c822";
const githubCopilotBadgeLink = "https://www.credly.com/badges/e8fd9833-c41b-40b9-8af6-7c7105b7f5c2";
const githubAdministrationBadgeLink =
  "https://learn.microsoft.com/fr-fr/users/arnaudflaesch-5043/credentials/84831c38dd0a695a";

const leadingSafeBadgeLink = "https://www.credly.com/badges/73047751-ef1f-47b9-a0d1-6c4f24319c61";
const googleCloudDigitalLeaderBadgeLink = "https://www.credly.com/badges/b849f990-e002-40ac-b8dd-ac3f5f9fa211";
const googleCloudProfessionalDeveloperBadgeLink = "https://www.credly.com/badges/6fc2687b-3a79-4828-b164-f5da38917bd0";
const inrCertificateLink = "https://numerique-responsable.univ-lr.fr/ecocertifications/";

export const certificationsData: ICertificationGroup[] = [
  {
    organization: { name: "GitHub", link: "https://github.com/", logoPath: "/icons/tools/github.png" },
    certifications: [
      {
        name: "GitHub Actions",
        date: new Date(2024, 2, 1),
        badgeLink: githubActionsBadgeLink,
        imagePath: "/certifications/github-actions.png"
      },
      {
        name: "GitHub Advanced Security",
        date: new Date(2024, 2, 1),
        badgeLink: githubAdvancedSecurityBadgeLink,
        imagePath: "/certifications/github-advanced-security.png"
      },
      {
        name: "GitHub Foundations",
        date: new Date(2024, 6, 5),
        badgeLink: githubFoundationsBadgeLink,
        imagePath: "/certifications/github-foundations.png"
      },
      {
        name: "GitHub Copilot",
        date: new Date(2024, 7, 16),
        badgeLink: githubCopilotBadgeLink,
        imagePath: "/certifications/github-copilot.png"
      },
      {
        name: "GitHub Administration",
        date: new Date(2024, 8, 30),
        badgeLink: githubAdministrationBadgeLink,
        imagePath: "/certifications/github-administration.png"
      }
    ]
  },
  {
    organization: {
      name: "Google Cloud",
      link: "https://cloud.google.com/",
      logoPath: "/icons/tools/google-cloud.png"
    },
    certifications: [
      {
        name: "Professional Cloud Developer",
        date: new Date(2024, 5, 4),
        badgeLink: googleCloudProfessionalDeveloperBadgeLink,
        imagePath: "/certifications/professional-cloud-developer-certification.png"
      },
      {
        name: "Cloud Digital Leader",
        date: new Date(2024, 5, 4),
        badgeLink: googleCloudDigitalLeaderBadgeLink,
        imagePath: "/certifications/cloud-digital-leader-certification.png"
      }
    ]
  },
  {
    organization: {
      name: "Scaled Agile",
      link: "https://scaledagile.com/",
      logoPath: "/certifications/organizations/scaled-agile.svg",
      whiteLogo: true
    },
    certifications: [
      {
        name: "SAFe 6 Agilist",
        date: new Date(2024, 4, 16),
        badgeLink: leadingSafeBadgeLink,
        imagePath: "/certifications/certified-safe-6-agilist.png"
      }
    ]
  },
  {
    organization: { name: "Scrum.org", link: "https://www.scrum.org/", logoPath: "/icons/socials/scrum-org-icon.png" },
    certifications: [
      {
        name: "Professional Scrum Master I",
        date: new Date(2023, 11, 1),
        badgeLink: scrumOrgLink,
        imagePath: "/certifications/professional-scrum-master-i-psm-i.png"
      },
      {
        name: "Professional Scrum Master II",
        date: new Date(2023, 11, 1),
        badgeLink: scrumOrgLink,
        imagePath: "/certifications/professional-scrum-master-ii-psm-ii.png"
      },
      {
        name: "Professional Scrum Product Owner I",
        date: new Date(2025, 6, 1),
        badgeLink: scrumOrgLink,
        imagePath: "/certifications/PSPO1.png"
      },
      {
        name: "Professional Scrum with Kanban I",
        date: new Date(2025, 6, 1),
        badgeLink: scrumOrgLink,
        imagePath: "/certifications/PSK1.png"
      },
      {
        name: "Professional Scrum Product Owner II",
        date: new Date(2025, 9, 4),
        badgeLink: scrumOrgLink,
        imagePath: "/certifications/PSPO2.png"
      }
    ]
  },
  {
    organization: {
      name: "Institut du Numérique Responsable",
      link: "https://institutnr.org/",
      logoPath: "/certifications/organizations/inr.png",
      wordmark: true
    },
    certifications: [
      {
        name: "SUSTAINABLE.IT.KNOWLEDGE.CERTIFICATE",
        date: new Date(2024, 3, 1),
        badgeLink: inrCertificateLink,
        imagePath: "/certifications/numerique-responsable.png",
        landscape: true
      }
    ]
  }
];
