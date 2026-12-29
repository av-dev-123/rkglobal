import Link from "next/link";
import Image from "next/image";
import { productCategories } from "./data/product-categories";
import ExportMap from "./components/export-map";
import RevealOnScroll from "./components/reveal-on-scroll";
import {
  createItemListJsonLd,
  createPageMetadata,
  SITE_DESCRIPTION,
  serializeJsonLd,
} from "./seo";

const homeMetadata = createPageMetadata({
  title: "R.K. Global Co.",
  description: SITE_DESCRIPTION,
  path: "/",
});

export const metadata = {
  ...homeMetadata,
  title: { absolute: "R.K. Global Co." },
  openGraph: { ...homeMetadata.openGraph, title: "R.K. Global Co." },
  twitter: { ...homeMetadata.twitter, title: "R.K. Global Co." },
};
const values = [
  ["fa-shield-halved", "Uncompromising Quality"],
  ["fa-gears", "Precision Engineering"],
  ["fa-handshake", "Customer Satisfaction"],
  ["fa-globe", "Worldwide Export"],
  ["fa-truck-fast", "On-Time Delivery"],
] as const;

const features = [
  ["fa-gem", "Premium", "Quality Products"],
  ["fa-gear", "Advanced", "Manufacturing"],
  ["fa-handshake-simple", "Trusted by", "Customers"],
  ["fa-globe", "Global Business", "Partner"],
  ["fa-stopwatch", "Timely", "Delivery"],
  ["fa-headset", "Dedicated", "Support"],
] as const;

const categoriesJsonLd = createItemListJsonLd(
  productCategories.map((card) => ({
    name: card.title,
    path: `/products/${card.slug}`,
  })),
);

const Home = () => (
  <main>
    <RevealOnScroll />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(categoriesJsonLd) }}
    />

    <section id="home" className="hero-section relative isolate overflow-hidden pt-10 pb-14 lg:py-16 border-b border-slate-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100 mix-blend-multiply"
        style={{ backgroundImage: "url('/assets/global-network.jpeg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-white/50 to-white/10"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <div className="lg:col-span-6 z-10 reveal-up">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-black text-navyDark tracking-tight leading-none">
              <span className="block">R.K GLOBAL CO.</span>
              <span className="flex items-center gap-3 my-2.5">
                <span className="h-[2px] w-7 bg-slate-400" />
                <span className="font-heading text-xs sm:text-sm font-bold tracking-[0.16em] text-slate-700 uppercase">
                  Manufacturer &amp; Exporter
                </span>
                <span className="h-[2px] w-7 bg-slate-400" />
              </span>
            </h1>
            <h2 className="font-heading italic font-extrabold text-3xl sm:text-4xl lg:text-[40px] leading-[1.12] text-navyDark mt-3">
              Driving Quality,<br />
              <span className="text-brandBlue">Powering Performance.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] font-bold text-slate-800 leading-relaxed max-w-md">
              Your Trusted Partner in Precision Parts &amp; Agricultural Solutions.
            </p>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed max-w-md">
              Manufacturer and exporter of tractor parts, rotavator parts, auto parts and bicycle parts.
            </p>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-slate-800">
              {["Premium Quality Products", "Innovative Manufacturing", "Global Presence"].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-brandBlue text-white flex items-center justify-center text-[10px] shrink-0">
                    <i className="fa-solid fa-check" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <a href="#products" className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-navyDark via-brandBlue to-brandBlueLight text-white font-heading font-bold text-sm shadow-md hover:shadow-lg hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200">
                <span>Explore Our Products</span>
                <i className="fa-solid fa-arrow-right text-xs" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative reveal-up">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brandBlue/15 via-transparent to-brandGold/20 blur-xl" />
            <div className="relative z-10 mx-auto aspect-video w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/assets/homepage-banner.webp"
                alt="R.K Global Company welcome banner with product categories, export markets, and company information"
                fill
                sizes="(min-width: 1280px) 42rem, (min-width: 1024px) 50vw, 100vw"
                quality={90}
                preload
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="products" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="title-with-lines font-heading text-2xl sm:text-3xl font-extrabold text-navyDark text-center mb-9">
          Our Product Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productCategories.map((card) => (
            <Link
              key={card.slug}
              href={`/products/${card.slug}`}
              aria-label={`View ${card.title}`}
              className="group block rounded-2xl overflow-hidden bg-white shadow-card border border-slate-200/80 hover:-translate-y-1 hover:border-slate-300 transition-all duration-200 reveal-up"
            >
              <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-gradient-to-r from-navyDark to-[#133563] px-4 py-3.5 flex items-center justify-between gap-2 text-white">
                <div className="flex items-center gap-3 min-w-0">
                  <i className={`fa-solid ${card.icon} text-sky-400 text-xl shrink-0`} />
                  <div className="truncate">
                    <h3 className="font-heading font-bold text-sm sm:text-[15px] leading-tight truncate">{card.title}</h3>
                    <p className="text-[11px] text-slate-300 truncate">{card.subtitle}</p>
                  </div>
                </div>
                <span className="w-7 h-7 rounded-full bg-brandBlueLight/90 group-hover:bg-brandGold text-white flex items-center justify-center text-xs shrink-0 group-hover:scale-105 transition-all duration-200">
                  <i className="fa-solid fa-arrow-right" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section id="about" className="py-12 sm:py-16 bg-gradient-to-b from-slate-50/70 to-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          <div className="lg:col-span-5 reveal-up">
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-card border border-slate-200 group">
              <Image
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"
                alt="R.K Global Co. Manufacturing Facility"
                fill
                sizes="(min-width: 1280px) 32rem, (min-width: 1024px) 42vw, 100vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-xl shadow-md border border-slate-200 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brandBlue" />
                <span className="font-heading font-extrabold text-xs sm:text-sm text-navyDark tracking-wide">R.K GLOBAL CO.</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 reveal-up">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-navyDark mb-3">About R.K GLOBAL CO.</h2>
            <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed">
              <strong className="text-navyDark font-bold">R.K GLOBAL COMPANY</strong> is a leading manufacturer of high-quality Tractor Parts, Rotavator Parts, Auto Parts, and Bicycle Parts. We are committed to delivering durable, precision-engineered products that meet the highest standards of quality, reliability, and performance.
            </p>
            <div className="mt-5">
              <Link href="/about" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-navyDark to-brandBlue text-white font-heading font-bold text-xs sm:text-sm shadow-md hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200">
                <span>Know More</span><i className="fa-solid fa-arrow-right text-xs" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-3 lg:border-l lg:border-slate-200 lg:pl-6 reveal-up">
            <ul className="space-y-4">
              {values.map(([icon, label]) => (
                <li key={label} className="flex items-center gap-3.5">
                  <span className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 text-brandBlue flex items-center justify-center text-base shrink-0">
                    <i className={`fa-solid ${icon}`} />
                  </span>
                  <span className="font-heading font-bold text-xs sm:text-[13.5px] text-navyDark leading-snug">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="why-choose" className="py-12 sm:py-14 bg-gradient-to-r from-[#071830] via-navyDark to-[#071830] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="title-with-lines title-with-lines-light font-heading text-xl sm:text-2xl lg:text-[26px] font-extrabold text-center mb-10">
          Why Choose R.K GLOBAL CO.?
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-4 text-center">
          {features.map(([icon, first, second], index) => (
            <div key={first + second} className={`group flex flex-col items-center px-2 reveal-up ${index < 5 ? "lg:border-r lg:border-white/15" : ""}`}>
              <div className="w-14 h-14 rounded-full border border-brandGold/50 bg-brandGold/10 flex items-center justify-center text-brandGold text-2xl mb-3 group-hover:bg-brandGold/20 group-hover:-translate-y-0.5 transition-all duration-200">
                <i className={`${index < 1 ? "fa-regular" : "fa-solid"} ${icon}`} />
              </div>
              <h3 className="font-heading font-bold text-xs sm:text-[13px] leading-snug text-slate-100">{first}<br />{second}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="export" className="relative overflow-hidden bg-gradient-to-b from-[#061830] via-[#0a2344] to-[#061830] py-14 sm:py-16 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8 reveal-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-400/10 border border-sky-400/25 text-sky-300 text-xs font-bold uppercase tracking-wider mb-3">
            <i className="fa-solid fa-earth-asia text-brandGold" /><span>Global Export Network</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            Exporting Directly from <br /><span className="text-emerald-400">India</span> to <span className="text-brandGold">5+ Countries</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-300">
            Empowering Agriculture and Mobility with Quality Components shipped worldwide across South Asia, the Middle East, and East Africa.
          </p>
        </div>

        <ExportMap />
      </div>
    </section>

    <section id="contact" className="bg-gradient-to-r from-[#071931] via-[#0e3262] to-[#071931] py-7 sm:py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brandGold/15 border border-brandGold/40 text-brandGold flex items-center justify-center text-2xl shrink-0">
            <i className="fa-solid fa-handshake" />
          </div>
          <div>
            <h2 className="font-heading italic font-extrabold text-xl sm:text-2xl text-white">Let&apos;s Grow Together</h2>
            <p className="text-xs sm:text-sm text-sky-100/90 mt-0.5">Connect with us for business inquiries, bulk orders and export opportunities.</p>
          </div>
        </div>
        <a
          href="mailto:rkglobalco1@gmail.com?subject=Business%20Enquiry%20-%20R.K%20Global%20Co."
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#f8e082] via-[#e2b93b] to-[#c7981c] text-navyDark font-heading font-extrabold text-xs sm:text-sm shadow-md hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200 shrink-0"
        >
          <span>Get in Touch</span><i className="fa-solid fa-arrow-right text-xs" />
        </a>
      </div>
    </section>
  </main>
);

export default Home;