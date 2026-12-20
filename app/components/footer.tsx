import Link from "next/link";
import Image from "next/image";
import { productCategories } from "../data/product-categories";

const Footer = () => (
  <footer className="bg-white border-t border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3 flex flex-col items-center sm:items-start mb-[-30px] sm:mb-0">
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0 transition-opacity duration-200 hover:opacity-80"
          >
            <Image
              src="/images/logo.png"
              alt="R.K. Global Co. logo"
              width={559}
              height={559}
              className="h-auto w-[200px] max-w-[200px] object-contain"
            />
          </a>
        </div>

        <div className="lg:col-span-3 text-center sm:text-left">
          <h3 className="font-heading font-bold text-sm text-navyDark mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-xs sm:text-[13px] text-slate-600 font-medium">
            {[
              ["/", "Home"],
              ["/about", "About Us"],
              ["/products", "Products"],
            ].map(([href, label]) => (
              <li key={label}>
                <Link
                  href={href}
                  className="hover:text-brandBlue transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 text-center sm:text-left">
          <h3 className="font-heading font-bold text-sm text-navyDark mb-3">
            Our Products
          </h3>
          <ul className="space-y-2 text-xs sm:text-[13px] text-slate-600 font-medium">
            {productCategories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/products/${category.slug}`}
                  className="hover:text-brandBlue transition-colors duration-200"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 text-center sm:text-left">
          <h3 className="font-heading font-bold text-sm text-navyDark mb-3">
            Contact Us
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-700 font-medium">
            {[
              ["tel:+918968440828", "+91 8968440828"],
              ["tel:+919815142893", "+91 9815142893"],
              ["mailto:rkglobalco1@gmail.com", "rkglobalco1@gmail.com"],
            ].map(([href, label]) => (
              <li
                key={label}
                className="flex justify-center sm:justify-start items-center gap-2.5"
              >
                <i
                  className={`fa-solid ${
                    href.startsWith("tel:") ? "fa-phone" : "fa-envelope"
                  } text-navyDark text-xs`}
                />
                <a
                  href={href}
                  className="hover:text-brandBlue transition-colors duration-200"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>

    <div className="bg-navyDark text-slate-300 text-xs py-3.5 text-center px-4">
      <p>
        © 2026 R.K GLOBAL CO. All Rights Reserved. | Driving Quality, Powering
        Performance.
      </p>
    </div>
  </footer>
);

export default Footer;
