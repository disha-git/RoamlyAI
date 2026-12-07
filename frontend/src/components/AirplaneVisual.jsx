import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Plane, Sparkles, CloudSun } from "lucide-react";

export default function AirplaneVisual() {
  const { scrollY } = useScroll();

  // Gentle ascending parallax effect on scroll
  const planeY = useTransform(scrollY, [0, 520], [0, -52]);
  const planeX = useTransform(scrollY, [0, 520], [0, 24]);
  const badgeLeftY = useTransform(scrollY, [0, 520], [0, -24]);
  const badgeRightY = useTransform(scrollY, [0, 520], [0, -34]);

  return (
    <div className="relative mx-auto mt-6 w-full max-w-6xl select-none pt-4 sm:mt-8 sm:pt-8">
      {/* Ambient Atmospheric Glow Behind Plane */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[620px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-white/30 blur-[90px]"
      />

      {/* Mobile Stack / Desktop Floating Cards */}
      <div className="relative z-20 mx-auto mb-3 grid max-w-md grid-cols-1 gap-2.5 px-4 md:mb-0 md:block md:max-w-none md:px-0">
        {/* Card 1: Flight Agent (Upper-Left) */}
        <motion.div
          style={{ y: badgeLeftY }}
          initial={{ opacity: 0, x: -20, y: 14 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="md:absolute md:left-4 md:top-10 lg:left-8 lg:top-8"
        >
          <div className="agent-float-card float-4s flex items-center gap-3 rounded-2xl px-4 py-3 text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#2563EB]">
              <Plane className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <p className="text-xs font-semibold tracking-tight text-[#0F172A]">
                  Flight Agent: Best fare locked
                </p>
              </div>
              <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                ANA Non-stop · $482 saved vs avg
              </p>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Itinerary Agent (Repositioned Up & Right clear of airplane nose) */}
        <motion.div
          style={{ y: badgeRightY }}
          initial={{ opacity: 0, x: 20, y: 14 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="md:absolute md:-top-4 md:right-2 lg:-top-6 lg:right-4"
        >
          <div className="agent-float-card float-52s flex items-center gap-3 rounded-2xl px-4 py-3 text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
                </span>
                <p className="text-xs font-semibold tracking-tight text-[#0F172A]">
                  Itinerary Agent: 5-day Tokyo plan ready
                </p>
              </div>
              <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                Shibuya boutique stay · Dining curated
              </p>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Weather Agent (Lifted cleanly above bottom edge & clouds) */}
        <motion.div
          style={{ y: badgeLeftY }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="md:absolute md:bottom-28 md:left-6 lg:bottom-32 lg:left-12"
        >
          <div className="agent-float-card float-6s flex items-center gap-3 rounded-2xl px-4 py-3 text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <CloudSun className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                </span>
                <p className="text-xs font-semibold tracking-tight text-[#0F172A]">
                  Weather Agent: Clear skies · 22°C
                </p>
              </div>
              <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                Synced for outdoor Tokyo walks
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Ascending Commercial Jetliner + Clouds + Contrails */}
      <motion.div
        style={{ y: planeY, x: planeX }}
        initial={{ opacity: 0, y: 45, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-full max-w-[900px] pt-2 md:pt-8"
      >
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            viewBox="0 0 1100 470"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full drop-shadow-[0_32px_48px_rgba(25,75,145,0.2)]"
            role="img"
            aria-label="Modern commercial jetliner ascending into clear blue skies"
          >
            <defs>
              <linearGradient id="fuselageGrad" x1="360" y1="120" x2="540" y2="310" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="48%" stopColor="#F4F9FF" />
                <stop offset="76%" stopColor="#D7EBFF" />
                <stop offset="100%" stopColor="#94C5F8" />
              </linearGradient>

              <linearGradient id="fuselageHighlight" x1="310" y1="160" x2="780" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="wingUpper" x1="390" y1="190" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F8FBFF" />
                <stop offset="60%" stopColor="#DDEEFF" />
                <stop offset="100%" stopColor="#B8DCFF" />
              </linearGradient>

              <linearGradient id="wingFar" x1="590" y1="175" x2="770" y2="95" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E6F2FF" />
                <stop offset="100%" stopColor="#A9D4FC" />
              </linearGradient>

              <linearGradient id="tailFinGrad" x1="250" y1="220" x2="220" y2="115" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3A7BD5" />
                <stop offset="55%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>

              <linearGradient id="engineGrad" x1="410" y1="200" x2="425" y2="265" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#DBEAFE" />
                <stop offset="100%" stopColor="#82B7F2" />
              </linearGradient>

              <linearGradient id="contrailGrad" x1="80" y1="360" x2="420" y2="210" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.72" />
              </linearGradient>

              <filter id="cloudBlur" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="16" />
              </filter>
              <filter id="softContrailBlur" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>

            {/* Contrails */}
            <g filter="url(#softContrailBlur)">
              <path
                d="M110 154 C60 175, 25 190, -40 218"
                stroke="url(#contrailGrad)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M425 256 C300 315, 165 375, 20 438"
                stroke="url(#contrailGrad)"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M665 182 C540 240, 380 312, 220 382"
                stroke="url(#contrailGrad)"
                strokeWidth="11"
                strokeLinecap="round"
              />
            </g>

            {/* Soft Background Cloud Bank */}
            <g filter="url(#cloudBlur)" opacity="0.72">
              <ellipse cx="220" cy="365" rx="190" ry="46" fill="#FFFFFF" />
              <ellipse cx="880" cy="342" rx="200" ry="48" fill="#FFFFFF" />
              <ellipse cx="560" cy="405" rx="380" ry="66" fill="#FFFFFF" />
            </g>

            {/* Aircraft Assembly */}
            <g transform="translate(-10, 14)">
              <path d="M275 232 L210 198 L235 192 L310 218 Z" fill="#C4E1FC" />

              {/* Far Wing */}
              <path
                d="M522 174 L748 92 L764 82 L769 86 L750 104 L575 188 Z"
                fill="url(#wingFar)"
              />
              <g transform="translate(615, 145) rotate(-22)">
                <rect x="0" y="0" width="48" height="22" rx="11" fill="#BFDFFF" />
                <ellipse cx="48" cy="11" rx="4.5" ry="10.5" fill="#1E3A5F" />
              </g>

              {/* Vertical Tail Fin */}
              <path
                d="M250 236 L192 126 C188 118, 194 110, 204 110 L234 110 C244 110, 252 118, 260 130 L328 214 Z"
                fill="url(#tailFinGrad)"
              />
              <path
                d="M214 134 C228 158, 250 186, 286 212 L262 216 C236 192, 218 164, 206 138 Z"
                fill="rgba(255,255,255,0.85)"
              />

              {/* Main Fuselage */}
              <path
                d="M242 248
                   C290 226, 460 156, 650 96
                   C725 72, 795 62, 836 74
                   C852 79, 858 90, 845 102
                   C824 120, 772 142, 704 166
                   C530 228, 355 278, 265 272
                   C244 270, 232 254, 242 248 Z"
                fill="url(#fuselageGrad)"
              />
              <path
                d="M295 231 C420 176, 610 110, 775 74 C798 69, 816 70, 825 75 C775 84, 620 128, 330 228 Z"
                fill="url(#fuselageHighlight)"
              />

              {/* Cockpit Windshield */}
              <path
                d="M782 78 L804 74 C814 73, 822 76, 826 81 L798 88 C790 89, 783 84, 782 78 Z"
                fill="#0F172A"
              />
              <path
                d="M786 78 L803 75 L807 80 L790 83 Z"
                fill="rgba(135,206,250,0.45)"
              />

              {/* Cabin Windows */}
              <g fill="#1E3A5F" opacity="0.72">
                {Array.from({ length: 24 }).map((_, idx) => {
                  const t = idx / 23;
                  const cx = 365 + t * 380;
                  const cy = 216 - t * 124;
                  return (
                    <rect
                      key={idx}
                      x={cx}
                      y={cy}
                      width="6.5"
                      height="3.8"
                      rx="1.8"
                      transform={`rotate(-18.5 ${cx} ${cy})`}
                    />
                  );
                })}
              </g>

              <path
                d="M276 254 C420 202, 605 140, 795 92"
                stroke="#3A7BD5"
                strokeOpacity="0.35"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Near Wing */}
              <path
                d="M495 198 L168 152 L145 130 L153 128 L182 146 L422 224 Z"
                fill="url(#wingUpper)"
              />
              <path
                d="M495 198 L168 152 L146 130"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M168 152 L145 130 L153 128 L175 148 Z"
                fill="#3A7BD5"
              />

              {/* Near Engine */}
              <g transform="translate(382, 206) rotate(-18.5)">
                <path d="M18 -10 L48 -6 L42 6 L12 4 Z" fill="#CBDDF5" />
                <rect x="0" y="0" width="76" height="36" rx="16" fill="url(#engineGrad)" />
                <path d="M10 7 L64 7" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
                <ellipse cx="74" cy="18" rx="7" ry="17" fill="#E2EEFF" />
                <ellipse cx="75" cy="18" rx="5.5" ry="14" fill="#0F172A" />
                <ellipse cx="76" cy="18" rx="2.2" ry="4" fill="#94A3B8" />
              </g>

              <path d="M262 252 L176 244 L196 232 L288 238 Z" fill="#E8F3FF" />
            </g>

            {/* Foreground White Clouds Blending Smoothly into #FFFFFF */}
            <g>
              <ellipse cx="120" cy="435" rx="240" ry="64" fill="#FFFFFF" opacity="0.72" filter="url(#cloudBlur)" />
              <ellipse cx="420" cy="445" rx="290" ry="70" fill="#FFFFFF" opacity="0.88" filter="url(#cloudBlur)" />
              <ellipse cx="750" cy="442" rx="280" ry="68" fill="#FFFFFF" opacity="0.85" filter="url(#cloudBlur)" />
              <ellipse cx="990" cy="435" rx="220" ry="60" fill="#FFFFFF" opacity="0.74" filter="url(#cloudBlur)" />
            </g>
          </svg>
        </motion.div>
      </motion.div>

      {/* Seamless Cloud-to-White Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 left-0 right-0 z-10 h-28 bg-gradient-to-t from-white via-white/85 to-transparent"
      />
    </div>
  );
}
