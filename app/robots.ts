import type { MetadataRoute } from "next";
import { SITE_URL } from "./seo";

const robots = (): MetadataRoute.Robots => ({
  rules: [
    {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        // "/thank-you", // add any private or utility pages here
      ],
    },
  ],
  sitemap: `${SITE_URL}/sitemap.xml`,
  host: SITE_URL,
});

export default robots;