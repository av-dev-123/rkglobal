"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { productCategories } from "../data/product-categories";

const productLinks = productCategories.map(
  ({ slug, title }) => [`/products/${slug}`, title] as const,
);

const mobileLinks = [
  ["/#why-choose", "Manufacturing"],
  ["/#about", "Quality Assurance"],
  ["/#products", "Gallery"],
  ["/#export", "Export"],
  ["/#contact", "Contact Us"],
] as const;

const socialLinks = [
  ["Facebook", "fa-facebook-f", "https://www.facebook.com/share/1JM9cDiHp1/?mibextid=wwXIfr"],
  ["LinkedIn", "fa-linkedin-in", "https://www.linkedin.com/in/rk-global-co-5333a0456?utm_source=share_via&utm_content=profile&utm_medium=member_ios"],
  ["Instagram", "fa-instagram", "https://www.instagram.com/rkglobalco?gwpx=eWlpNGE2M2dtMGpt&utm_source=qr"],
   ["Google", "fa-google", "https://share.google/5IAjOsEarISp0VmvR"],
] as const;

const DesktopDropdown = ({
  title,
  href,
  links,
  active = false,
}: {
  title: string;
  href: string;
  links: readonly (readonly [string, string])[];
  active?: boolean;
}) => (
  <div className="relative group">
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`px-3 py-2 rounded-lg flex items-center gap-1 transition-all duration-200 ${
        active
          ? "bg-gradient-to-r from-brandBlue to-brandBlueLight text-white shadow-sm hover:brightness-105"
          : "hover:text-brandBlue hover:bg-sky-50/70"
      }`}
    >
      <span>{title}</span>
      <i className="fa-solid fa-chevron-down text-[10px] opacity-70 group-hover:rotate-180 transition-transform" />
    </Link>
    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all absolute left-0 top-full pt-2 w-52">
      <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2 text-xs">
        {links.map(([linkHref, label]) => (
          <Link
            key={label}
            href={linkHref}
            className="block px-4 py-2 rounded-md hover:bg-sky-50 hover:text-brandBlue font-semibold transition-colors duration-200"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  </div>
);

const MobileAccordion = ({
  title,
  open,
  onToggle,
  links,
  onLinkClick,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  links: readonly (readonly [string, string])[];
  onLinkClick: () => void;
}) => (
  <div>
    <button
      type="button"
      aria-expanded={open}
      onClick={onToggle}
      className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg hover:bg-slate-100 transition-colors duration-200"
    >
      <span>{title}</span>
      <i
        className={`fa-solid fa-chevron-down text-xs transition-transform ${
          open ? "rotate-180" : ""
        }`}
      />
    </button>

    {open && (
      <div className="pl-6 pr-2 py-1 space-y-1 text-xs text-slate-600">
        {links.map(([href, label]) => (
          <Link
            key={label}
            href={href}
            onClick={onLinkClick}
            className="block py-2 px-2 rounded-md hover:bg-sky-50 hover:text-brandBlue transition-colors duration-200"
          >
            {label}
          </Link>
        ))}
      </div>
    )}
  </div>
);

const Header = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState<"about" | "products" | null>(
    null,
  );

  const closeMenu = () => {
    setMenuOpen(false);
    setAccordionOpen(null);
  };

  const toggleAccordion = (name: "about" | "products") => {
    setAccordionOpen((current) => (current === name ? null : name));
  };

  return (
    <>
      <div className="bg-navyDark text-white text-xs sm:text-[13px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href="mailto:rkglobalco1@gmail.com"
              className="flex items-center gap-2 hover:text-brandGold transition-colors duration-200"
            >
              <i className="fa-solid fa-envelope text-sky-400" />
              <span>rkglobalco1@gmail.com</span>
            </a>

            <div className="flex items-center gap-2">
              <i className="fa-solid fa-phone text-sky-400" />
              <a href="tel:+918968440828" className="hover:text-brandGold transition-colors duration-200">
                +91 8968440828
              </a>
              <span className="text-white/40">|</span>
              <a href="tel:+919815142893" className="hover:text-brandGold transition-colors duration-200">
                +91 9815142893
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 ml-auto sm:ml-0">
            <Link
              href="/#export"
              className="hidden sm:flex items-center gap-1.5 text-slate-200 hover:text-brandGold transition-colors duration-200"
            >
              <i className="fa-solid fa-globe text-sky-400" />
              <span>Exporting to 5+ Countries</span>
            </Link>

            <div className="flex items-center gap-2">
              {socialLinks.map(([label, icon,link]) => (
                <a
                  key={label}
                  href={link}
                  target="_blank"
                  aria-label={label}
                  className="w-6 h-6 rounded-full bg-white text-navyDark flex items-center justify-center hover:bg-brandGold hover:text-white hover:-translate-y-0.5 transition-all duration-200 text-[11px]"
                >
                  <i className={`fa-brands ${icon}`} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header
        id="main-header"
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="shrink-0 transition-opacity duration-200 hover:opacity-80">
              <Image
                src="/images/logo.png"
                alt="R.K. Global Co. logo"
                width={559}
                height={559}
                className="h-24 w-auto"
              />
            </Link>

            <nav className="hidden xl:flex items-center gap-1 text-[13.5px] font-semibold text-navyDark">
              <Link
                href="/#home"
                aria-current={pathname === "/" ? "page" : undefined}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                  pathname === "/"
                    ? "bg-gradient-to-r from-brandBlue to-brandBlueLight text-white shadow-sm hover:brightness-105"
                    : "hover:text-brandBlue hover:bg-sky-50/70"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                aria-current={pathname === "/about" ? "page" : undefined}
                className={`px-3 py-2 rounded-full transition-colors duration-200 ${
                  pathname === "/about"
                    ? "bg-gradient-to-r from-brandBlue to-brandBlueLight text-white shadow-sm hover:brightness-105"
                    : "hover:text-brandBlue hover:bg-sky-50/70"
                }`}
              >
                About Us
              </Link>
              <DesktopDropdown
                title="Products"
                href="/#products"
                links={productLinks}
                active={pathname.startsWith("/products")}
              />
              <Link href="/#why-choose" className="px-3 py-2 rounded-lg hover:text-brandBlue hover:bg-sky-50/70 transition-colors duration-200">
                Manufacturing
              </Link>
              <Link href="/#about" className="px-3 py-2 rounded-lg hover:text-brandBlue hover:bg-sky-50/70 transition-colors duration-200">
                Quality Assurance
              </Link>
              <Link href="/#products" className="px-3 py-2 rounded-lg hover:text-brandBlue hover:bg-sky-50/70 transition-colors duration-200">
                Gallery
              </Link>
              <Link href="/#export" className="px-3 py-2 rounded-lg hover:text-brandBlue hover:bg-sky-50/70 transition-colors duration-200">
                Export
              </Link>
              <Link href="/#contact" className="px-3 py-2 rounded-lg hover:text-brandBlue hover:bg-sky-50/70 transition-colors duration-200">
                Contact Us
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/918968440828"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#1f9d55] via-[#1b7f48] to-[#0f5fa8] text-white text-xs sm:text-[13px] font-bold shadow-md hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="w-5 h-5 rounded-full bg-waGreen flex items-center justify-center">
                  <i className="fa-brands fa-whatsapp" />
                </span>
                <span>WhatsApp Enquiry</span>
              </a>

              <button
                type="button"
                aria-label="Toggle Menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((open) => !open)}
                className="xl:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 text-navyDark hover:border-brandBlue/40 hover:bg-sky-50 transition-all duration-200"
              >
                <i
                  className={`fa-solid ${
                    menuOpen ? "fa-xmark text-xl" : "fa-bars text-lg"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-menu"
            className="xl:hidden bg-white border-t border-slate-200 shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1 text-sm font-semibold text-navyDark">
              <Link
                href="/#home"
                onClick={closeMenu}
                aria-current={pathname === "/" ? "page" : undefined}
                className={`block px-4 py-2.5 rounded-lg transition-all duration-200 ${
                  pathname === "/"
                    ? "bg-brandBlue text-white hover:brightness-105"
                    : "hover:bg-slate-100 hover:text-brandBlue"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={closeMenu}
                aria-current={pathname === "/about" ? "page" : undefined}
                className={`block px-4 py-2.5 rounded-lg transition-all duration-200 ${
                  pathname === "/about"
                    ? "bg-brandBlue text-white"
                    : "hover:bg-slate-100 hover:text-brandBlue"
                }`}
              >
                About Us
              </Link>

              <MobileAccordion
                title="Products"
                open={accordionOpen === "products"}
                onToggle={() => toggleAccordion("products")}
                links={productLinks}
                onLinkClick={closeMenu}
              />

              {mobileLinks.map(([href, label]) => (
                <Link
                  key={label}
                  href={href}
                  onClick={closeMenu}
                  className="block px-4 py-2.5 rounded-lg hover:bg-slate-100 hover:text-brandBlue transition-colors duration-200"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
