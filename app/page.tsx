"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { productCategories } from "./data/product-categories";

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

const testimonials = [
  {
    quote:
      "R.K GLOBAL CO. delivers excellent quality and on-time supply. A reliable partner for our business.",
    author: "Global Distributor, Germany",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Their tractor components offer outstanding durability and consistent performance.",
    author: "Agricultural Equipment Trader, Nepal",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "A dependable supplier with strong quality control and responsive customer support.",
    author: "Import Partner, UAE",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  },
] as const;

type LeafletMap = {
  hasLayer: (layer: LeafletTileLayer) => boolean;
  removeLayer: (layer: LeafletTileLayer) => void;
  setView: (center: [number, number], zoom: number) => LeafletMap;
  flyTo: (center: [number, number], zoom: number, options?: object) => LeafletMap;
  remove: () => void;
};

type LeafletTileLayer = {
  on: (event: string, handler: () => void) => LeafletTileLayer;
  addTo: (map: LeafletMap) => LeafletTileLayer;
};

type LeafletPolyline = {
  addTo: (map: LeafletMap) => LeafletPolyline;
  setStyle: (style: object) => LeafletPolyline;
};

type LeafletMarker = {
  addTo: (map: LeafletMap) => LeafletMarker;
  bindTooltip: (text: string, options?: object) => LeafletMarker;
  on: (event: string, handler: () => void) => LeafletMarker;
};

type LeafletGeoJson = {
  addTo: (map: LeafletMap) => LeafletGeoJson;
};

type WorldFeature = {
  id: string;
  [key: string]: unknown;
};

type WorldData = {
  type: "FeatureCollection";
  features: WorldFeature[];
};

type LeafletStatic = {
  map: (
    element: HTMLElement,
    options: { center: [number, number]; zoom: number; minZoom: number; maxZoom: number; scrollWheelZoom: boolean; worldCopyJump: boolean },
  ) => LeafletMap;
  tileLayer: (url: string, options: { attribution?: string; maxZoom: number }) => LeafletTileLayer;
  polyline: (points: [number, number][], options: object) => LeafletPolyline;
  marker: (point: [number, number], options: object) => LeafletMarker;
  divIcon: (options: object) => object;
  geoJSON: (data: WorldData, options: object) => LeafletGeoJson;
};

declare global {
  interface Window {
    L?: LeafletStatic;
  }
}

const Home = () => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const mapElement = document.getElementById("real-export-map");
    if (!mapElement || !window.L) return;

    const L = window.L;
    const defaultCenter: [number, number] = [16.5, 68];
    const defaultZoom = window.innerWidth < 640 ? 3 : 4;
    const map = L.map(mapElement, {
      center: defaultCenter,
      zoom: defaultZoom,
      minZoom: 2,
      maxZoom: 7,
      scrollWheelZoom: false,
      worldCopyJump: true,
    });

    const osmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
    });

    let tileErrors = 0;
    osmLayer.on("tileerror", () => {
      tileErrors += 1;
      if (tileErrors > 6 && map.hasLayer(osmLayer)) {
        map.removeLayer(osmLayer);
      }
    });
    osmLayer.addTo(map);

    const highlightedISO: Record<string, { color: string; fillOpacity: number }> = {
      IND: { color: "#22c55e", fillOpacity: 0.25 },
      NPL: { color: "#d4af37", fillOpacity: 0.28 },
      BGD: { color: "#d4af37", fillOpacity: 0.28 },
      LKA: { color: "#d4af37", fillOpacity: 0.28 },
      ARE: { color: "#d4af37", fillOpacity: 0.28 },
      KEN: { color: "#d4af37", fillOpacity: 0.28 },
    };

    fetch("https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json")
      .then((response) => response.json())
      .then((worldData: WorldData) => {
        L.geoJSON(worldData, {
          style: {
            color: "#1e3a5f",
            weight: 0.9,
            opacity: 0.75,
            fillColor: "#0c2748",
            fillOpacity: 0.55,
          },
        }).addTo(map);

        const filteredFeatures = worldData.features.filter(
          (feature) => highlightedISO[feature.id],
        );
        L.geoJSON(
          { type: "FeatureCollection", features: filteredFeatures },
          {
            style: (feature: WorldFeature) => {
              const config = highlightedISO[feature.id];
              if (!config) return {};
              return {
                color: config.color,
                weight: 1.6,
                opacity: 0.9,
                fillColor: config.color,
                fillOpacity: config.fillOpacity,
              };
            },
          },
        ).addTo(map);
      })
      .catch(() => undefined);

    const indiaOrigin: [number, number] = [30.901, 75.8573];
    const destinations = [
      { id: "nepal", name: "Nepal", coords: [27.7172, 85.324] as [number, number], region: "South Asia Corridor", cargo: "Tractor, Rotavator & Bicycle Parts", offset: 3.2 },
      { id: "bangladesh", name: "Bangladesh", coords: [23.8103, 90.4125] as [number, number], region: "South Asia Corridor", cargo: "Bicycle Components & Agricultural Parts", offset: 3.6 },
      { id: "srilanka", name: "Sri Lanka", coords: [7.8731, 80.7718] as [number, number], region: "Indian Ocean Maritime Route", cargo: "Auto Parts, Tractor & Bicycle Spares", offset: -3.5 },
      { id: "uae", name: "UAE", coords: [25.2048, 55.2708] as [number, number], region: "Middle East Gulf Corridor", cargo: "Precision Auto & Industrial Components", offset: 4.5 },
      { id: "kenya", name: "Kenya", coords: [-1.2921, 36.8219] as [number, number], region: "East Africa Maritime Route", cargo: "Agricultural Tractor & Rotavator Parts", offset: 6.5 },
    ];

    const indiaIcon = L.divIcon({
      className: "",
      html: '<div class="map-pin-wrapper map-pin-origin"><span class="map-pin-dot"></span><span class="map-pin-tag">INDIA (Origin Hub)</span></div>',
      iconSize: [165, 28],
      iconAnchor: [8, 14],
    });
    L.marker(indiaOrigin, { icon: indiaIcon, zIndexOffset: 1000 })
      .addTo(map)
      .bindTooltip("<strong>India — Manufacturing & Export Origin</strong><br/>Shipping Worldwide", { direction: "top" });

    const createCurvedPoints = (
      start: [number, number],
      end: [number, number],
      offset: number,
    ) => {
      const points: [number, number][] = [];
      const midLat = (start[0] + end[0]) / 2;
      const midLng = (start[1] + end[1]) / 2;
      const dLat = end[0] - start[0];
      const dLng = end[1] - start[1];
      const norm = Math.sqrt(dLat * dLat + dLng * dLng) || 1;
      const ctrlLat = midLat + (-dLng / norm) * offset;
      const ctrlLng = midLng + (dLat / norm) * offset;

      for (let step = 0; step <= 48; step += 1) {
        const t = step / 48;
        points.push([
          (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * ctrlLat + t * t * end[0],
          (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * ctrlLng + t * t * end[1],
        ]);
      }
      return points;
    };

    const routeStatus = document.getElementById("export-route-status");
    const routeLayers: Record<string, { glowLine: LeafletPolyline; routeLine: LeafletPolyline; dest: (typeof destinations)[number] }> = {};

    destinations.forEach((dest) => {
      const arcCoords = createCurvedPoints(indiaOrigin, dest.coords, dest.offset);
      const glowLine = L.polyline(arcCoords, { color: "#38bdf8", weight: 5, opacity: 0.2 }).addTo(map);
      const routeLine = L.polyline(arcCoords, { color: "#d4af37", weight: 2.4, opacity: 0.92, className: "export-route-arc" }).addTo(map);
      const destIcon = L.divIcon({
        className: "",
        html: `<div class="map-pin-wrapper" data-dest="${dest.id}"><span class="map-pin-dot"></span><span class="map-pin-tag">${dest.name}</span></div>`,
        iconSize: [115, 24],
        iconAnchor: [6, 12],
      });
      const marker = L.marker(dest.coords, { icon: destIcon }).addTo(map);
      routeLayers[dest.id] = { glowLine, routeLine, dest };

      const highlightCorridor = () => {
        Object.values(routeLayers).forEach((item) => {
          item.routeLine.setStyle({ color: "#d4af37", weight: 2.2, opacity: 0.45 });
          item.glowLine.setStyle({ opacity: 0.1 });
        });
        routeLine.setStyle({ color: "#38bdf8", weight: 3.8, opacity: 1 });
        glowLine.setStyle({ opacity: 0.4 });
        if (routeStatus) routeStatus.textContent = `India → ${dest.name} (${dest.region}) • ${dest.cargo}`;
      };
      const restoreCorridors = () => {
        Object.values(routeLayers).forEach((item) => {
          item.routeLine.setStyle({ color: "#d4af37", weight: 2.4, opacity: 0.92 });
          item.glowLine.setStyle({ opacity: 0.2 });
        });
        if (routeStatus) routeStatus.textContent = "Active Destinations: Nepal • Bangladesh • Sri Lanka • UAE • Kenya";
      };

      marker.on("mouseover", highlightCorridor);
      marker.on("mouseout", restoreCorridors);
      marker.on("click", () => {
        highlightCorridor();
        map.flyTo(dest.coords, 5, { duration: 0.9 });
      });
    });

    const resetButton = document.getElementById("reset-export-map");
    const resetMap = () => {
      map.flyTo(defaultCenter, defaultZoom, { duration: 0.8 });
      Object.values(routeLayers).forEach((item) => {
        item.routeLine.setStyle({ color: "#d4af37", weight: 2.4, opacity: 0.92 });
        item.glowLine.setStyle({ opacity: 0.2 });
      });
      if (routeStatus) routeStatus.textContent = "Active Destinations: Nepal • Bangladesh • Sri Lanka • UAE • Kenya";
    };
    resetButton?.addEventListener("click", resetMap);

    return () => {
      resetButton?.removeEventListener("click", resetMap);
      map.remove();
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % testimonials.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    const revealElements = document.querySelectorAll(".reveal-up");
    revealElements.forEach((element) => revealObserver.observe(element));

    return () => revealObserver.disconnect();
  }, []);

  const previousTestimonial = () => {
    setTestimonialIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1,
    );
  };

  const nextTestimonial = () => {
    setTestimonialIndex((current) => (current + 1) % testimonials.length);
  };

  const testimonial = testimonials[testimonialIndex];

  return (
    <main>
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
                R.K GLOBAL CO.
              </h1>
              <div className="flex items-center gap-3 my-2.5">
                <span className="h-[2px] w-7 bg-slate-400" />
                <span className="font-heading text-xs sm:text-sm font-bold tracking-[0.16em] text-slate-700 uppercase">
                  Manufacturer
                </span>
                <span className="h-[2px] w-7 bg-slate-400" />
              </div>
              <h2 className="font-heading italic font-extrabold text-3xl sm:text-4xl lg:text-[40px] leading-[1.12] text-navyDark mt-3">
                Driving Quality,<br />
                <span className="text-brandBlue">Powering Performance.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] font-bold text-slate-800 leading-relaxed max-w-md">
                Your Trusted Partner in Precision Parts &amp; Agricultural Solutions.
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
                <strong className="text-navyDark font-bold">R.K GLOBAL COMPANY</strong> is a leading manufacturer of high-quality Bicycle Parts, Tractor Parts, Rotavator Parts, and Auto Parts. We are committed to delivering durable, precision-engineered products that meet the highest standards of quality, reliability, and performance.
              </p>
              <div className="mt-5">
                <a href="/about" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-navyDark to-brandBlue text-white font-heading font-bold text-xs sm:text-sm shadow-md hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200">
                  <span>Know More</span><i className="fa-solid fa-arrow-right text-xs" />
                </a>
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

          <div className="relative rounded-2xl overflow-hidden border border-sky-400/25 bg-[#061830] shadow-2xl reveal-up">
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#081d38]/95 backdrop-blur-md border-b border-white/10 text-xs">
              <div className="flex items-center gap-2.5 text-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-heading font-bold text-white">Origin Hub:</span><span>India (Manufacturing &amp; Export Dispatch)</span>
              </div>
              <div id="export-route-status" className="text-sky-300 font-semibold">Active Destinations: Nepal • Bangladesh • Sri Lanka • UAE • Kenya</div>
              <button id="reset-export-map" type="button" className="text-[11px] font-heading font-bold text-brandGold hover:text-white underline underline-offset-4 transition-colors duration-200">Reset Map View</button>
            </div>
            <div id="real-export-map" aria-label="Real World Map showing exports from India to Nepal, Bangladesh, Sri Lanka, UAE, and Kenya" />
            <div className="relative z-20 grid grid-cols-1 sm:grid-cols-3 gap-4 px-5 py-4 bg-[#071931] border-t border-white/10 text-xs">
              <div className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 shrink-0" /><div><p className="font-heading font-bold text-white">India (Origin Hub)</p><p className="text-slate-400">Precision Manufacturing &amp; Export Dispatch</p></div></div>
              <div className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-brandGold ring-4 ring-brandGold/20 shrink-0" /><div><p className="font-heading font-bold text-white">5 Export Markets</p><p className="text-slate-400">Nepal, Bangladesh, Sri Lanka, UAE &amp; Kenya</p></div></div>
              <div className="flex items-center gap-3"><i className="fa-solid fa-ship text-sky-400 text-base shrink-0" /><div><p className="font-heading font-bold text-white">Sea &amp; Air Freight Ready</p><p className="text-slate-400">100% QC Inspected Export Packaging</p></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* <section id="testimonials" className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="title-with-lines font-heading text-2xl sm:text-3xl font-extrabold text-navyDark text-center mb-8">
            What Our Clients Say
          </h2>
          <div className="relative flex items-center justify-center gap-3 sm:gap-6">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={previousTestimonial}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-navyDark hover:bg-brandBlue hover:-translate-x-0.5 text-white flex items-center justify-center shadow-md shrink-0 transition-all duration-200"
            >
              <i className="fa-solid fa-chevron-left text-xs" />
            </button>
            <div className="w-full max-w-2xl rounded-2xl sm:rounded-full bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 border border-slate-200/90 shadow-card px-6 sm:px-10 py-5">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md shrink-0"
                />
                <div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    <i className="fa-solid fa-quote-left text-brandBlue/60 mr-1" />
                    {testimonial.quote}
                  </p>
                  <p className="mt-1.5 text-xs italic font-semibold text-slate-500">
                    - {testimonial.author}
                  </p>
                </div>
              </div>
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={nextTestimonial}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-navyDark hover:bg-brandBlue hover:translate-x-0.5 text-white flex items-center justify-center shadow-md shrink-0 transition-all duration-200"
            >
              <i className="fa-solid fa-chevron-right text-xs" />
            </button>
          </div>
          <div className="flex items-center justify-center gap-2 mt-5">
            {testimonials.map((item, index) => (
              <button
                key={item.author}
                type="button"
                aria-label={`Slide ${index + 1}`}
                onClick={() => setTestimonialIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  index === testimonialIndex
                    ? "w-5 bg-navyDark"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </section> */}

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
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=rkglobalco1%40gmail.com&su=Business%20Enquiry%20-%20R.K%20Global%20Co." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#f8e082] via-[#e2b93b] to-[#c7981c] text-navyDark font-heading font-extrabold text-xs sm:text-sm shadow-md hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200 shrink-0">
            <span>Get in Touch</span><i className="fa-solid fa-arrow-right text-xs" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Home;
