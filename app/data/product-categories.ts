export const productCategories = [
 
  {
    slug: "tractor-parts",
    title: "Tractor Parts",
    subtitle: "Built for Tough Work.",
    icon: "fa-tractor",
    image: "/images/tractor-cover.webp",
    imageWidth: 1600,
    imageHeight: 900,
    gallery: [
      ...Array.from(
        { length: 10 },
        (_, index) => `/images/tractor-img-${index + 1}.webp`,
      ),
      "/images/tractor-img-11.jpeg",
    ],
    description:
      "Find out about our tractor parts for agricultural applications. Contact us for current product availability and specifications.",
  },
  {
    slug: "rotavator-parts",
    title: "Rotavator Parts",
    subtitle: "Stronger Roots. Higher Yields.",
    icon: "fa-gear",
    image: "/images/rotavator-cover.webp",
    imageWidth: 1536,
    imageHeight: 1024,
    gallery: [1, 2, 3, 4, 5, 6, 7, 9, 10].map(
      (imageNumber) => `/images/rotavator-img-${imageNumber}.webp`,
    ),
    description:
      "Learn more about our rotavator parts for agricultural equipment. Contact us for current product availability and specifications.",
  },
  {
    slug: "auto-parts",
    title: "Auto Parts",
    subtitle: "Drive with Confidence.",
    icon: "fa-truck-front",
    image: "/images/auto-parts-cover.webp",
    imageWidth: 1536,
    imageHeight: 1024,
    gallery: [1, 2, 3, 4].map(
      (imageNumber) => `/images/auto-img-${imageNumber}.webp`,
    ),
    description:
      "Discover our auto parts range for automotive applications. Contact us for current product availability and specifications.",
  },
   {
    slug: "bicycle-parts",
    title: "Bicycle Parts",
    subtitle: "Ride Better. Go Further.",
    icon: "fa-bicycle",
    image: "/images/bicycle-cover.webp",
    imageWidth: 1177,
    imageHeight: 756,
    gallery: Array.from(
      { length: 3 },
      (_, index) => `/images/bicycle-img-${index + 1}.webp`,
    ),
    description:
      "Explore R.K GLOBAL CO.'s range of bicycle parts and components. Contact us for current product availability and specifications.",
  }
] as const;
