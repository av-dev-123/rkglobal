import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { productCategories } from "@/app/data/product-categories";
import ProductGallery from "@/app/components/product-gallery";
import { createPageMetadata, serializeJsonLd, SITE_URL } from "@/app/seo";

type ProductCategoryPageProps = {
  params: Promise<{ category: string }>;
};

const getCategory = (slug: string) =>
  productCategories.find((category) => category.slug === slug);

const ProductCategoryFallback = () => (
  <main aria-busy="true" aria-label="Loading product category">
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#071931] via-navyDark to-brandBlue">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-70 mix-blend-screen"
        style={{ backgroundImage: "url('/assets/global-network.jpeg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071931]/75 via-navyDark/45 to-transparent"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-36 rounded bg-white/20" />
          <div className="h-12 w-12 rounded-xl bg-white/20" />
          <div className="h-9 w-3/4 rounded bg-white/20" />
          <div className="h-5 w-1/2 rounded bg-white/20" />
          <div className="h-16 max-w-xl rounded bg-white/20" />
        </div>
        <div className="h-64 animate-pulse rounded-2xl bg-white/10 sm:h-80" />
      </div>
    </section>
    <section className="bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-3 text-center">
          <div className="mx-auto h-4 w-28 rounded bg-slate-200" />
          <div className="mx-auto h-8 w-56 rounded bg-slate-200" />
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-56 animate-pulse rounded-2xl border border-slate-200 bg-white sm:h-64"
            />
          ))}
        </div>
      </div>
    </section>
  </main>
);

export const generateStaticParams = () =>
  productCategories.map(({ slug }) => ({ category: slug }));

export const generateMetadata = async ({
  params,
}: ProductCategoryPageProps): Promise<Metadata> => {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return {
      title: "Product category not found",
      robots: { index: false, follow: true },
    };
  }

  return createPageMetadata({
    title: `${category.title} Manufacturer`,
    description: category.description,
    path: `/products/${category.slug}`,
    image: category.image,
    imageAlt: `${category.title} product range`,
    imageWidth: category.imageWidth,
    imageHeight: category.imageHeight,
  });
};

const ProductCategoryContent = async ({ params }: ProductCategoryPageProps) => {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) notFound();

  const enquirySubject = encodeURIComponent(
    `Product Enquiry - ${category.title}`,
  );
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=rkglobalco1%40gmail.com&su=${enquirySubject}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.title,
        item: `${SITE_URL}/products/${category.slug}`,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#071931] via-navyDark to-brandBlue text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-70 mix-blend-screen"
          style={{ backgroundImage: "url('/assets/global-network.jpeg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071931]/75 via-navyDark/45 to-transparent"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-5 lg:px-8 lg:py-20">
          <div className="lg:col-span-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm text-sky-200 transition-colors hover:text-white"
            >
              <i className="fa-solid fa-arrow-left text-xs" />
              All product categories
            </Link>
            <div className="mt-8 flex h-12 w-12 items-center justify-center rounded-xl border border-brandGold/40 bg-brandGold/10 text-xl text-brandGold">
              <i className={`fa-solid ${category.icon}`} />
            </div>
            <h1 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl">
              {category.title}
            </h1>
            <p className="mt-2 font-semibold text-sky-100">{category.subtitle}</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200 sm:text-base">
              {category.description}
            </p>
          </div>

          <div className="lg:col-span-2 overflow-hidden rounded-2xl border-4 border-white/15 shadow-2xl">
            <Image
              src={category.image}
              alt={category.title}
              width={category.imageWidth}
              height={category.imageHeight}
              sizes="(min-width: 1280px) 28rem, (min-width: 1024px) 40vw, 100vw"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brandBlue">
              Product catalog
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-navyDark sm:text-3xl">
              {category.title}
            </h2>
          </div>

          {category.gallery.length > 0 ? (
            <ProductGallery
              categoryTitle={category.title}
              images={category.gallery}
            />
          ) : (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center shadow-sm sm:px-10">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sky-50 text-brandBlue">
                <i className="fa-solid fa-box-open text-lg" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-navyDark">
                Product list coming soon
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">
                We don&apos;t have the itemized {category.title.toLowerCase()} catalog
                online yet. Contact us for the current range, specifications, and
                availability.
              </p>
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navyDark to-brandBlue px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                Ask about {category.title}
                <i className="fa-solid fa-arrow-right text-xs" />
              </a>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

const ProductCategoryPage = ({ params }: ProductCategoryPageProps) => (
  <Suspense fallback={<ProductCategoryFallback />}>
    <ProductCategoryContent params={params} />
  </Suspense>
);

export default ProductCategoryPage;
