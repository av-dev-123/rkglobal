import type { MetadataRoute } from "next";
import { productCategories } from "./data/product-categories";
import { SITE_URL } from "./seo";

const sitemap = (): MetadataRoute.Sitemap => [
  {
    url: new URL("/", SITE_URL).toString(),
    images: [new URL("/assets/homepage-banner.webp", SITE_URL).toString()],
  },
  {
    url: new URL("/about", SITE_URL).toString(),
  },
  {
    url: new URL("/products", SITE_URL).toString(),
  },
  ...productCategories.map((category) => ({
    url: new URL(`/products/${category.slug}`, SITE_URL).toString(),
    images: [category.image, ...category.gallery].map((image) =>
      new URL(image, SITE_URL).toString(),
    ),
  })),
];

export default sitemap;
