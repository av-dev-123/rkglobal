"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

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

const DEFAULT_STATUS =
  "Active Destinations: Nepal • Bangladesh • Sri Lanka • UAE • Kenya";

const ExportMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<HTMLButtonElement>(null);
  const [leafletReady, setLeafletReady] = useState(false);

  // Leaflet may already be on the page (client-side navigation back to home).
  useEffect(() => {
    if (window.L) setLeafletReady(true);
  }, []);

  useEffect(() => {
    const mapElement = mapRef.current;
    if (!leafletReady || !mapElement || !window.L) return;

    let cancelled = false;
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
        if (cancelled) return;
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

    const setStatus = (text: string) => {
      if (statusRef.current) statusRef.current.textContent = text;
    };

    const routeLayers: Record<string, { glowLine: LeafletPolyline; routeLine: LeafletPolyline; dest: (typeof destinations)[number] }> = {};

    const restoreCorridors = () => {
      Object.values(routeLayers).forEach((item) => {
        item.routeLine.setStyle({ color: "#d4af37", weight: 2.4, opacity: 0.92 });
        item.glowLine.setStyle({ opacity: 0.2 });
      });
      setStatus(DEFAULT_STATUS);
    };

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
        setStatus(`India → ${dest.name} (${dest.region}) • ${dest.cargo}`);
      };

      marker.on("mouseover", highlightCorridor);
      marker.on("mouseout", restoreCorridors);
      marker.on("click", () => {
        highlightCorridor();
        map.flyTo(dest.coords, 5, { duration: 0.9 });
      });
    });

    const resetButton = resetRef.current;
    const resetMap = () => {
      map.flyTo(defaultCenter, defaultZoom, { duration: 0.8 });
      restoreCorridors();
    };
    resetButton?.addEventListener("click", resetMap);

    return () => {
      cancelled = true;
      resetButton?.removeEventListener("click", resetMap);
      map.remove();
    };
  }, [leafletReady]);

  return (
    <>
      <Script
        src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        strategy="lazyOnload"
        onLoad={() => setLeafletReady(true)}
      />
      <div className="relative rounded-2xl overflow-hidden border border-sky-400/25 bg-[#061830] shadow-2xl reveal-up">
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#081d38]/95 backdrop-blur-md border-b border-white/10 text-xs">
          <div className="flex items-center gap-2.5 text-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-heading font-bold text-white">Origin Hub:</span>
            <span>India (Manufacturing &amp; Export Dispatch)</span>
          </div>
          <div ref={statusRef} className="text-sky-300 font-semibold">
            {DEFAULT_STATUS}
          </div>
          <button
            ref={resetRef}
            type="button"
            className="text-[11px] font-heading font-bold text-brandGold hover:text-white underline underline-offset-4 transition-colors duration-200"
          >
            Reset Map View
          </button>
        </div>
        <div
          id="real-export-map"
          ref={mapRef}
          role="region"
          aria-label="Real World Map showing exports from India to Nepal, Bangladesh, Sri Lanka, UAE, and Kenya"
        />
        <div className="relative z-20 grid grid-cols-1 sm:grid-cols-3 gap-4 px-5 py-4 bg-[#071931] border-t border-white/10 text-xs">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 shrink-0" />
            <div>
              <p className="font-heading font-bold text-white">India (Origin Hub)</p>
              <p className="text-slate-400">Precision Manufacturing &amp; Export Dispatch</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-brandGold ring-4 ring-brandGold/20 shrink-0" />
            <div>
              <p className="font-heading font-bold text-white">5 Export Markets</p>
              <p className="text-slate-400">Nepal, Bangladesh, Sri Lanka, UAE &amp; Kenya</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-ship text-sky-400 text-base shrink-0" />
            <div>
              <p className="font-heading font-bold text-white">Sea &amp; Air Freight Ready</p>
              <p className="text-slate-400">100% QC Inspected Export Packaging</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExportMap;