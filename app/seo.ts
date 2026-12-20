import type { Metadata } from "next";

export const SITE_URL = "https://www.rkglobalco.com";
export const SITE_NAME = "R.K. Global Co.";
export const SITE_DESCRIPTION =
  "R.K. Global Co. manufactures and exports bicycle parts, tractor parts, rotavator parts, and auto parts. Explore product categories and contact us for specifications, availability, and export enquiries.";
export const DEFAULT_OG_IMAGE = "/assets/homepage-share.webp";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export const createPageMetadata = ({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${SITE_NAME} product range`,
  imageWidth = 1200,
  imageHeight = 630,
}: PageMetadataInput): Metadata => {
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: path,
      title: socialTitle,
      description,
      images: [{ url: image, alt: imageAlt, width: imageWidth, height: imageHeight }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
};

export const serializeJsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description: SITE_DESCRIPTION,
  email: "rkglobalco1@gmail.com",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91 8968440828",
      contactType: "sales",
    },
    {
      "@type": "ContactPoint",
      telephone: "+91 9815142893",
      contactType: "sales",
    },
  ],
  sameAs: [
    "https://www.facebook.com/share/1JM9cDiHp1/?mibextid=wwXIfr",
    "https://www.linkedin.com/in/rk-global-co-5333a0456?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    "https://www.instagram.com/rkglobalco?gwpx=eWlpNGE2M2dtMGpt&utm_source=qr",
  ],
  knowsAbout: [
    "Bicycle parts",
    "Tractor parts",
    "Rotavator parts",
    "Auto parts",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
};
