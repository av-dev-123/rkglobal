export const productCategories = [
  {
    slug: "bicycle-parts",
    title: "Bicycle Parts",
    subtitle: "Ride Better. Go Further.",
    icon: "fa-bicycle",
    image:
      "/images/bicycle-cover.jpeg",
     gallery: Array.from(
      { length: 3 },
      (_, index) =>
        `/images/bicycle-img-${index + 1}.${index === 0 ? "jpeg" : "jpeg"}`,
    ),
    description:
      "Explore R.K GLOBAL CO.'s range of bicycle parts and components. Contact us for current product availability and specifications.",
  },
  {
    slug: "tractor-parts",
    title: "Tractor Parts",
    subtitle: "Built for Tough Work.",
    icon: "fa-tractor",
    image:
      "/images/tractor-cover.PNG",
    gallery: Array.from(
      { length: 10 },
      (_, index) =>
        `/images/tractor-img-${index + 1}.${index === 0 ? "jpeg" : "PNG"}`,
    ),
    description:
      "Find out about our tractor parts for agricultural applications. Contact us for current product availability and specifications.",
  },
  {
    slug: "rotavator-parts",
    title: "Rotavator Parts",
    subtitle: "Stronger Roots. Higher Yields.",
    icon: "fa-gear",
    image:
      "/images/rotavator-cover.png",
    gallery: [1, 2, 3, 4, 5, 6, 7, 9, 10].map(
      (imageNumber) => `/images/rotavator-img-${imageNumber}.PNG`,
    ),
    description:
      "Learn more about our rotavator parts for agricultural equipment. Contact us for current product availability and specifications.",
  },
  {
    slug: "auto-parts",
    title: "Auto Parts",
    subtitle: "Drive with Confidence.",
    icon: "fa-truck-front",
    image:
     "/images/auto-parts-cover.png",
    gallery: [1, 2, 3, 4].map(
      (imageNumber) => `/images/auto-img-${imageNumber}.PNG`,
    ),
    description:
      "Discover our auto parts range for automotive applications. Contact us for current product availability and specifications.",
  },
] as const;
