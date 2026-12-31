import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ElevatorSidebar from "../components/ElevatorSidebar";
import Footer from "../components/Footer";
import IntroScreen from "../components/IntroScreen";
import GlobalBackground from "../components/GlobalBackground";
import { CONTACT_INFO } from "../components/contact/contactConfig";
import { socialLinks } from "../config/siteLinks";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_LOGO,
  SITE_NAME,
  SITE_URL,
} from "../config/siteMetadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: SITE_URL,
  title: {
    default: SITE_NAME,
    template: "%s | CCC, AKGEC",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SITE_KEYWORDS,
  authors: [{ name: "Cloud Computing Cell, AKGEC" }],
  creator: "Cloud Computing Cell, AKGEC",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_IN",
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
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [SITE_LOGO],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationJsonLd = {
  "@type": "Organization",
  "@id": `${SITE_URL.origin}/#organization`,
  name: "Cloud Computing Cell",
  alternateName: ["CCC AKGEC", "Cloud Computing Society AKGEC"],
  description: SITE_DESCRIPTION,
  url: SITE_URL.origin,
  logo: new URL(SITE_LOGO, SITE_URL).toString(),
  email: CONTACT_INFO.email,
  telephone: CONTACT_INFO.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${CONTACT_INFO.address}, Ajay Kumar Garg Engineering College`,
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201009",
    addressCountry: "IN",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Ajay Kumar Garg Engineering College",
    alternateName: "AKGEC",
    url: "https://www.akgec.ac.in",
  },
  sameAs: socialLinks.filter(({ href }) => href).map(({ href }) => href),
};

const websiteJsonLd = {
  "@type": "WebSite",
  "@id": `${SITE_URL.origin}/#website`,
  url: SITE_URL.origin,
  name: SITE_NAME,
  alternateName: ["Cloud Computing Cell", "CCC AKGEC"],
  publisher: {
    "@id": `${SITE_URL.origin}/#organization`,
  },
  inLanguage: "en-IN",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [organizationJsonLd, websiteJsonLd],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('ccc-intro-seen')==='1'){document.documentElement.dataset.cccIntroSeen='1'}}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <GlobalBackground />
        <IntroScreen />
        <ElevatorSidebar />
        <div className="site-content">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
