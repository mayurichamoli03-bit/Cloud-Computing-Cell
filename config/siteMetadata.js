const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_URL = new URL(configuredSiteUrl);
export const SITE_NAME = "Cloud Computing Cell | AKGEC";
export const SITE_DESCRIPTION =
  "Cloud Computing Cell (CCC), Ajay Kumar Garg Engineering College (AKGEC), is a student-led technical community focused on cloud computing, technology, innovation, learning, development, and events.";
export const SITE_LOGO = "/cloud-computing-cell-logo.png";
export const SITE_KEYWORDS = [
  "Cloud Computing Cell AKGEC",
  "CCC AKGEC",
  "Cloud Computing Cell",
  "Cloud Computing Society AKGEC",
  "AKGEC Cloud Computing",
  "Cloud Computing Events AKGEC",
];

export function createPageMetadata({ title, description, path }) {
  const brandedTitle = `${title} | CCC, AKGEC`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: brandedTitle,
      description,
      url: path,
      images: [
        {
          url: SITE_LOGO,
          width: 868,
          height: 768,
          alt: "Cloud Computing Cell, AKGEC logo",
        },
      ],
    },
    twitter: {
      card: "summary",
      title: brandedTitle,
      description,
      images: [SITE_LOGO],
    },
  };
}
