import React, { useEffect, useRef } from "react";
import L from "leaflet";

export default function RouteMap({
  stops = [],
  center = [35.6762, 139.6993],
  activeStopId,
  onSelectStop,
  dayNumber = 1,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);
  const markersByIdRef = useRef({});

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom: 13,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    // CartoDB Positron clean light tiles (no API key required)
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        subdomains: "abcd",
        maxZoom: 19,
      }
    ).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Re-plot markers & dotted polyline whenever day stops or activeStopId changes
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    markersByIdRef.current = {};

    const validStops = stops.filter(
      (s) => typeof s.lat === "number" && typeof s.lng === "number"
    );

    if (validStops.length === 0) {
      map.setView(center, 12);
      return;
    }

    const latLngs = validStops.map((s) => [s.lat, s.lng]);

    // Dotted route polyline connecting the day's stops
    if (latLngs.length > 1) {
      L.polyline(latLngs, {
        color: "#3A7BD5",
        weight: 3,
        opacity: 0.78,
        dashArray: "6, 8",
      }).addTo(group);
    }

    validStops.forEach((stop, idx) => {
      const isActive = stop.id === activeStopId;
      const pinBg = isActive ? "#0B132B" : "#3A7BD5";
      const pinScale = isActive ? "scale(1.18)" : "scale(1)";
      const ring = isActive
        ? "0 0 0 5px rgba(58,123,213,0.28), 0 8px 18px rgba(15,23,42,0.25)"
        : "0 4px 12px rgba(15,23,42,0.22)";

      const icon = L.divIcon({
        className: "roamly-map-pin",
        html: `<div style="
          width: 30px;
          height: 30px;
          border-radius: 9999px;
          background: ${pinBg};
          color: #ffffff;
          border: 2.5px solid #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 700;
          box-shadow: ${ring};
          transform: ${pinScale};
          transition: transform 0.2s ease, background 0.2s ease;
        ">${idx + 1}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -14],
      });

      const marker = L.marker([stop.lat, stop.lng], { icon })
        .bindPopup(
          `<div style="font-family: Plus Jakarta Sans, sans-serif; min-width: 165px;">
            <div style="font-size: 10px; font-weight: 700; color: #3A7BD5; text-transform: uppercase;">${stop.time} · ${stop.category}</div>
            <div style="font-size: 13px; font-weight: 700; color: #0F172A; margin-top: 2px;">${stop.name}</div>
          </div>`
        )
        .addTo(group);

      marker.on("click", () => {
        onSelectStop?.(stop.id);
      });

      markersByIdRef.current[stop.id] = marker;
    });

    // Fit bounds cleanly when day changes or no stop is focused
    if (!activeStopId) {
      if (latLngs.length === 1) {
        map.setView(latLngs[0], 14);
      } else {
        map.fitBounds(L.latLngBounds(latLngs), { padding: [44, 44], maxZoom: 14 });
      }
    }
  }, [stops, activeStopId, dayNumber, center, onSelectStop]);

  // Pan & open popup when a timeline card is clicked
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !activeStopId) return;

    const targetStop = stops.find((s) => s.id === activeStopId);
    const marker = markersByIdRef.current[activeStopId];
    if (targetStop && typeof targetStop.lat === "number") {
      map.flyTo([targetStop.lat, targetStop.lng], 14, { duration: 0.55 });
      if (marker) {
        marker.openPopup();
      }
    }
  }, [activeStopId, stops]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-50 shadow-sm">
      {/* Top Overlay Header */}
      <div className="pointer-events-none absolute left-4 right-4 top-4 z-[400] flex items-center justify-between gap-2">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#3A7BD5]" />
          Day {dayNumber} Route · {stops.length} stops
        </div>
        <span className="rounded-full border border-slate-200/80 bg-white/85 px-3 py-1 text-[11px] font-medium text-slate-600 shadow-xs backdrop-blur-md">
          Click a card to pan
        </span>
      </div>

      <div ref={containerRef} className="h-[420px] w-full lg:h-[520px]" />
    </div>
  );
}
