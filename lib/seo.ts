import type { Metadata } from "next";
import { CONTACT_EMAIL, CONTACT_PHONE_HREF, FOUNDED, services, socials } from "./site-content";

// One canonical host. www and http redirect here.
export const BASE_URL = "https://rebellionllp.com";

export const HOME_TITLE = "Rebellion LLP | Technology Services, Products & Research";
export const HOME_DESCRIPTION =
  "Rebellion LLP is an Indian technology services and product company in fintech, climate, blockchain, payments and research. Makers of TierraTrace and BluPay.";

const ORG_ID = `${BASE_URL}/#organization`;
const SITE_ID = `${BASE_URL}/#website`;

export const absoluteUrl = (path: string) => (path === "/" ? BASE_URL : `${BASE_URL}${path}`);

// Every indexable page builds its metadata here, so title, description,
// canonical and social tags always describe the same page.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  const home = path === "/";
  const socialTitle = home ? title : `${title} | Rebellion LLP`;
  const image = { url: "/brand/og-wide.png", width: 1200, height: 630, alt: "Rebellion LLP logo" };
  return {
    title: home ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Rebellion",
      url,
      title: socialTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image.url] },
  };
}

// ── Structured data ── Only facts the company has published. No ratings,
// opening hours, price range or street address: none are confirmed.

export const organizationSchema = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Rebellion",
  legalName: "Rebellion LLP",
  alternateName: "Rebellion LLP",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    "@id": `${BASE_URL}/#logo`,
    url: `${BASE_URL}/brand/rebellion-logo-square.png`,
    contentUrl: `${BASE_URL}/brand/rebellion-logo-square.png`,
    width: 512,
    height: 512,
    caption: "Rebellion",
  },
  image: { "@id": `${BASE_URL}/#logo` },
  slogan: "Driving Technology for mankind",
  description: HOME_DESCRIPTION,
  foundingDate: FOUNDED,
  address: { "@type": "PostalAddress", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE_HREF,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_HREF,
    availableLanguage: "English",
    url: `${BASE_URL}/contact`,
  },
  sameAs: [...socials.map((s) => s.href)],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": SITE_ID,
  name: "Rebellion",
  alternateName: "Rebellion LLP",
  url: BASE_URL,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export function pageSchema({
  name,
  description,
  path,
  type = "WebPage",
  dateModified,
}: {
  name: string;
  description: string;
  path: string;
  type?: PageType;
  dateModified?: string;
}) {
  const url = absoluteUrl(path);
  return [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      ...(dateModified ? { dateModified } : {}),
    },
    ...(path === "/"
      ? []
      : [
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Rebellion", item: BASE_URL },
              { "@type": "ListItem", position: 2, name, item: url },
            ],
          },
        ]),
  ];
}

export const servicesSchema = services.map((s) => ({
  "@type": "Service",
  "@id": `${BASE_URL}/services#${s.id}`,
  name: s.title,
  description: s.body,
  provider: { "@id": ORG_ID },
}));
