import Link from "next/link";
import { productCategories } from "@/app/data/product-categories";
import ProductGallery from "@/app/components/product-gallery";
import { createPageMetadata } from "@/app/seo";

export const metadata = createPageMetadata({
  title: "All Products",
  description:
    "Browse R.K GLOBAL CO.'s bicycle, tractor, rotavator, and auto parts by category.",
  path: "/products",
});

const ProductsPage = () => (
  <main>
    <section className="bg-gradient-to-r from-[#071931] via-navyDark to-brandBlue text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-200">
          Product catalog
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
          All Products
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
          Browse our products by category. Select a category to see its full
          catalog and product information.
        </p>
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
                  {category.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {category.subtitle}
                </p>
              </div>
              <Link
                href={`/products/${category.slug}`}
                className="inline-flex items-center gap-2 self-start text-sm font-bold text-brandBlue transition-colors hover:text-navyDark sm:self-auto"
              >
                View All
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
            </div>
            <ProductGallery
              categoryTitle={category.title}
              images={category.gallery}
            />
          </section>
        ))}
      </div>
    </section>
  </main>
);

export default ProductsPage;
