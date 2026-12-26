import Link from "next/link";
import { productCategories } from "@/app/data/product-categories";
import ProductGallery from "@/app/components/product-gallery";
import { createPageMetadata, serializeJsonLd, SITE_URL } from "@/app/seo";

const PAGE_PATH = "/products";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_TITLE = "Tractor, Rotavator, Auto & Bicycle Parts";
const PAGE_DESCRIPTION =
  "Browse R.K. Global Co.'s catalog of tractor parts, rotavator parts, auto parts and bicycle parts. Manufactured in India and exported worldwide. Enquire today.";

// Show a short preview per category here. The full gallery lives on each
// category page, which avoids duplicate content and keeps this page light.
const PREVIEW_IMAGE_COUNT = 3;

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  imageAlt: "R.K. Global Co. tractor, rotavator, auto and bicycle parts catalog",
});

const productsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: `${PAGE_TITLE} | R.K. Global Co.`,
      description: PAGE_DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: { "@id": `${PAGE_URL}#categories` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: PAGE_URL },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#categories`,
      name: "R.K. Global Co. product categories",
      itemListElement: productCategories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.title,
        url: `${SITE_URL}/products/${category.slug}`,
      })),
    },
  ],
};

const ProductsPage = () => (
  <main>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(productsJsonLd) }}
    />

    <section className="bg-gradient-to-r from-[#071931] via-navyDark to-brandBlue text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <nav aria-label="Breadcrumb" className="text-sm text-sky-200">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              Products
            </li>
          </ol>
        </nav>

        <h1 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl">
          Tractor, Rotavator, Auto &amp; Bicycle Parts
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
          R.K. Global Co. manufactures and exports tractor parts, rotavator
          parts, auto parts and bicycle parts from India to customers in
          Nepal, Bangladesh, Sri Lanka, UAE and Kenya. Choose a category to see
          its full catalog, then contact us for specifications, availability
          and export enquiries.
        </p>

        <nav aria-label="Product categories" className="mt-6">
          <ul className="flex flex-wrap gap-3">
            {productCategories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/products/${category.slug}`}
                  className="inline-flex rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>

    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {productCategories.map((category) => (
          <section
            key={category.slug}
            aria-labelledby={`${category.slug}-heading`}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2
                  id={`${category.slug}-heading`}
                  className="font-heading text-2xl font-extrabold text-navyDark"
                >
                  <Link
                    href={`/products/${category.slug}`}
                    className="transition-colors hover:text-brandBlue"
                  >
                    {category.title}
                  </Link>
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {category.subtitle}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                  {category.description}
                </p>
              </div>
              <Link
                href={`/products/${category.slug}`}
                className="inline-flex items-center gap-2 self-start text-sm font-bold text-brandBlue transition-colors hover:text-navyDark sm:self-auto"
              >
                View all {category.title.toLowerCase()}
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
            </div>
            <ProductGallery
              categoryTitle={category.title}
              images={category.gallery.slice(0, PREVIEW_IMAGE_COUNT)}
            />
          </section>
        ))}

        <section
          aria-labelledby="enquiry-heading"
          className="rounded-2xl bg-gradient-to-r from-navyDark to-brandBlue p-6 text-white sm:p-8"
        >
          <h2
            id="enquiry-heading"
            className="font-heading text-2xl font-extrabold"
          >
            Need specifications or an export quote?
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-200">
            Tell us which parts you need and your destination country. We will
            reply with specifications, availability and packaging details.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://wa.me/918968440828"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-navyDark transition-colors hover:bg-slate-100"
            >
              WhatsApp enquiry
            </a>
            <a
              href="mailto:rkglobalco1@gmail.com?subject=Product%20Enquiry%20-%20R.K%20Global%20Co."
              className="inline-flex rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Email us
            </a>
          </div>
        </section>
      </div>
    </section>
  </main>
);

export default ProductsPage;