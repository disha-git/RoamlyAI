import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export function RoamlyLogo({ scrolled = false, className = "h-8 w-8" }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="10"
        fill={scrolled ? "#3A7BD5" : "rgba(255,255,255,0.2)"}
        stroke={scrolled ? "#2563EB" : "rgba(255,255,255,0.48)"}
        strokeWidth="1.25"
      />
      <path
        d="M10.5 23.5L25.5 10.5L20.5 25.5L17.2 19.8L10.5 23.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M17.2 19.8L25.5 10.5"
        stroke={scrolled ? "#93C5FD" : "#3A7BD5"}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "AI Agents", href: "#agents" },
  { label: "Itineraries", href: "#workspace" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar({ onPlanTrip, onLoginClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Transition into dark-text floating pill once past the blue hero region
      setScrolled(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="no-print fixed left-0 right-0 top-0 z-50 transition-all duration-300">
      <div
        className={`mx-auto transition-all duration-300 ${
          scrolled ? "mt-3 max-w-5xl px-4" : "max-w-7xl px-5 py-4 sm:px-8 lg:px-10"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "rounded-full border border-slate-200/80 bg-white/85 px-5 py-2.5 shadow-[0_14px_38px_-10px_rgba(15,23,42,0.14)] backdrop-blur-md"
              : "px-1 py-1"
          }`}
        >
          {/* Left: Brand */}
          <a
            href="#"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <RoamlyLogo
              scrolled={scrolled}
              className="h-9 w-9 transition-transform duration-300 group-hover:scale-105"
            />
            <span
              className={`text-lg font-bold tracking-tight transition-colors duration-300 ${
                scrolled ? "text-[#0F172A]" : "text-white"
              }`}
            >
              RoamlyAI
            </span>
          </a>

          {/* Center: Clean evenly spaced links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  scrolled
                    ? "text-slate-600 hover:text-[#0F172A]"
                    : "text-white/88 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Subtle Log in + Plan a Trip pill */}
          <div className="hidden items-center gap-5 md:flex">
            <button
              type="button"
              onClick={onLoginClick}
              className={`cursor-pointer text-sm font-medium transition-colors duration-200 ${
                scrolled
                  ? "text-slate-600 hover:text-[#0F172A]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Log in
            </button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={onPlanTrip}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold shadow-md transition-all ${
                scrolled
                  ? "bg-[#0B132B] text-white hover:bg-[#162347]"
                  : "bg-white text-[#0F172A] shadow-slate-900/10 hover:shadow-lg"
              }`}
            >
              Plan a Trip
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md md:hidden ${
              scrolled
                ? "bg-slate-100 text-[#0F172A]"
                : "bg-white/20 text-white"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-5 mt-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 shadow-xl backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col gap-2 px-5 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-[#0F172A]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onLoginClick();
                }}
                className="rounded-lg px-2 py-2 text-left text-sm font-medium text-slate-700 hover:bg-sky-50"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onPlanTrip();
                }}
                className="mt-1 w-full rounded-full bg-[#0B132B] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
              >
                Plan a Trip
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
