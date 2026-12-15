import Link from "next/link";
import { productCategories } from "../data/product-categories";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about R.K GLOBAL CO., a manufacturer of bicycle, tractor, rotavator, and auto parts.",
  path: "/about",
});

const priorities = [
  ["fa-shield-halved", "Quality first", "We focus on durable products and dependable standards."],
  ["fa-gears", "Precision", "Our product range serves bicycle, agricultural, and automotive needs."],
  ["fa-handshake", "Customer partnership", "We value clear communication and long-term business relationships."],
  ["fa-globe", "Global outlook", "We serve customers in India and international markets."],
] as const;

const AboutPage = () => (
  <main>
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#071931] via-navyDark to-[#0f5fa8] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-70 mix-blend-screen"
        style={{ backgroundImage: "url('/assets/global-network.jpeg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071931]/75 via-navyDark/45 to-transparent"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200">
          About R.K GLOBAL CO.
        </p>
        <h1 className="mt-3 max-w-3xl font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
          Quality parts for work that moves the world.
        </h1>
        <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
          We are a manufacturer of bicycle, tractor, rotavator, and
          auto parts, focused on quality, reliability, and lasting customer
          relationships.
        </p>
        <a
          href="#our-work"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-navyDark shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
        >
          Discover what we do
          <i className="fa-solid fa-arrow-down text-xs" />
        </a>
      </div>
    </section>

    <section id="our-work" className="bg-white py-14 sm:py-18">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-card">
          <video
          autoPlay
            loop
            muted
            controls
            playsInline
            preload="metadata"
            aria-label="R.K GLOBAL CO. manufacturing video"
            className="h-full w-full bg-slate-950 object-cover max-h-[400px] sm:max-h-[500px] lg:max-h-[500px]"
          >
            <source src="/images/container-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brandBlue">
            Who we are
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-navyDark sm:text-3xl">
            A reliable partner in precision parts
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            R.K GLOBAL COMPANY works across manufacturing and trade to supply
            parts for mobility and agriculture. Our range includes bicycle
            parts, tractor parts, rotavator parts, and auto parts.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            We aim to make every business interaction straightforward, from
            understanding product requirements to supporting timely delivery.
            Our focus is on dependable products and long-term customer
            relationships.
          </p>
        </div>
      </div>
    </section>

    <section className="border-y border-slate-100 bg-slate-50/80 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brandBlue">
            Our product range
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-navyDark sm:text-3xl">
            Supporting multiple industries
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {productCategories.map((product) => (
            <Link
              href={`/products/${product.slug}`}
              key={product.slug}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-lg text-brandBlue">
                <i className={`fa-solid ${product.icon}`} />
              </span>
              <h3 className="mt-4 font-heading text-base font-bold text-navyDark">
                {product.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {product.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brandBlue">
            What guides us
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-navyDark sm:text-3xl">
            The way we do business
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {priorities.map(([icon, title, description]) => (
            <div key={title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brandBlue text-white">
                <i className={`fa-solid ${icon}`} />
              </span>
              <div>
                <h3 className="font-heading text-sm font-bold text-navyDark">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-gradient-to-r from-[#071931] via-[#0e3262] to-[#071931] py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <div>
          <h2 className="font-heading text-xl font-extrabold sm:text-2xl">
            Let&apos;s build a reliable partnership.
          </h2>
          <p className="mt-1 text-sm text-sky-100">
            Contact us about products, orders, or export opportunities.
          </p>
        </div>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=rkglobalco1%40gmail.com&su=Business%20Enquiry%20-%20R.K%20Global%20Co."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#f8e082] via-[#e2b93b] to-[#c7981c] px-5 py-3 text-sm font-bold text-navyDark shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
        >
          Get in Touch
          <i className="fa-solid fa-arrow-right text-xs" />
        </a>
      </div>
    </section>
  </main>
);

export default AboutPage;
