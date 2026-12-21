import type { Metadata } from "next";

export const SITE_URL = "https://www.rkglobalco.com";
export const SITE_NAME = "R.K. Global Co.";
export const SITE_DESCRIPTION =
  "R.K. Global Co. manufactures and exports bicycle parts, tractor parts, rotavator parts, and auto parts. Explore product categories and contact us for specifications, availability, and export enquiries.";
export const DEFAULT_OG_IMAGE = "/assets/homepage-share.webp";

// Use this in app/layout.tsx: export const metadata = { metadataBase, ... }
export const metadataBase = new URL(SITE_URL);

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  noIndex?: boolean;
};

export const createPageMetadata = ({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${SITE_NAME} product range`,
  imageWidth = 1200,
  imageHeight = 630,
  noIndex = false,
}: PageMetadataInput): Metadata => {
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: path,
      title: socialTitle,
      description,
      images: [{ url: image, alt: imageAlt, width: imageWidth, height: imageHeight }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
};

export const serializeJsonLd = (data: object) =>
  JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/logo.png`,
  },
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  description: SITE_DESCRIPTION,
  email: "rkglobalco1@gmail.com",
  // TODO: add your real business address, then uncomment:
  // address: {
  //   "@type": "PostalAddress",
  //   streetAddress: "YOUR STREET ADDRESS",
  //   addressLocality: "YOUR CITY",
  //   addressRegion: "YOUR STATE",
  //   postalCode: "YOUR PIN CODE",
  //   addressCountry: "IN",
  // },
  areaServed: "Worldwide",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-8968440828",
      contactType: "sales",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Hindi", "Punjabi"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-9815142893",
      contactType: "sales",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Hindi", "Punjabi"],
    },
  ],
  sameAs: [
    // Facebook share links can't be cleaned; replace with your page's real URL (facebook.com/yourpagename)
    "https://www.facebook.com/share/1JM9cDiHp1/",
    "https://www.linkedin.com/in/rk-global-co-5333a0456",
    "https://www.instagram.com/rkglobalco/",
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

// Breadcrumbs for category/product pages.
// Usage: createBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Tractor Parts", path: "/tractor-parts" }])
export const createBreadcrumbJsonLd = (
  items: { name: string; path: string }[],
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

// Product/category listing pages.
export const createItemListJsonLd = (
  items: { name: string; path: string }[],
) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    url: `${SITE_URL}${item.path}`,
  })),
});