import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  MapPin,
  Calendar,
  Wallet,
  Sparkles,
} from "lucide-react";
import Navbar from "./Navbar";
import AirplaneVisual from "./AirplaneVisual";
import { DEMO_PRESETS } from "../data/presets";

export default function Hero({
  onStartPlanning,
  onWatchDemo,
  onSubmitTrip,
  onSelectDemoPreset,
  onLoginClick,
  destinationInputRef,
}) {
  const [destination, setDestination] = useState("Tokyo, Japan");
  const [duration, setDuration] = useState("5 Days");
  const [budgetStyle, setBudgetStyle] = useState("Mid-range ($2,100)");
  const [useLiveBackend, setUseLiveBackend] = useState(false);

  const handleBarSubmit = (e) => {
    e.preventDefault();
    const cleanDest = destination.trim() || "Tokyo, Japan";
    const cleanDur = duration.trim() || "5 Days";
    const cleanBudget = budgetStyle.trim() || "Mid-range";
    const composedPrompt = `Plan a ${cleanDur} ${cleanBudget} trip to ${cleanDest} including flights, boutique stays, weather-aware daily itinerary, and budget breakdown.`;

    onSubmitTrip({
      destination: cleanDest,
      duration: cleanDur,
      budgetStyle: cleanBudget,
      prompt: composedPrompt,
      useLiveBackend,
    });
  };

  const handleChipClick = (preset) => {
    setDestination(preset.destination);
    setDuration(preset.duration);
    setBudgetStyle(preset.budgetStyle);
    onSelectDemoPreset(preset, useLiveBackend);
  };

  return (
    <section className="roamly-sky-gradient relative overflow-hidden pt-20 sm:pt-24">
      {/* Ambient Sky Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-white/15 blur-[120px]"
      />

      <Navbar onPlanTrip={onStartPlanning} onLoginClick={onLoginClick} />

      <div className="relative z-20 mx-auto flex max-w-6xl flex-col items-center px-5 pt-8 text-center sm:px-8 sm:pt-12 lg:pt-14">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-white shadow-xs"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          Autonomous Multi-Agent Travel System
        </motion.div>

        {/* Two-line Centered Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.35rem]"
        >
          Our AI orchestrates
          <br />
          your{" "}
          <span className="font-editorial font-normal italic tracking-normal text-white">
            effortless journey
          </span>
        </motion.h1>

        {/* Strengthened Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-[560px] text-base font-medium leading-[1.6] text-white/95 [text-shadow:0_1px_14px_rgba(15,23,42,0.18)] sm:text-lg"
        >
          Meet a team of specialized AI travel agents working together to craft
          personalized itineraries, find the best flights, and handle every
          detail in seconds.
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStartPlanning}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B132B] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-slate-950/25 transition-all hover:bg-[#142042]"
          >
            Start Planning Free
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onWatchDemo}
            className="glass-pill inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/65 hover:bg-white/32 hover:shadow-lg"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25">
              <Play className="ml-0.5 h-2.5 w-2.5 fill-white text-white" />
            </span>
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Inline AI Trip Bar + One-Click Demo Presets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 w-full max-w-4xl"
        >
          <form
            onSubmit={handleBarSubmit}
            className="glass-trip-bar rounded-3xl p-2.5 sm:rounded-full sm:p-2"
          >
            <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1.25fr_0.8fr_1fr_auto]">
              {/* Destination */}
              <label className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2 text-left transition-colors hover:bg-slate-50/80 sm:rounded-full">
                <MapPin className="h-4 w-4 shrink-0 text-[#3A7BD5]" />
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Destination
                  </span>
                  <input
                    ref={destinationInputRef}
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Where to?"
                    className="w-full bg-transparent text-xs font-semibold text-[#0F172A] placeholder:text-slate-400 focus:outline-none sm:text-sm"
                  />
                </div>
              </label>

              {/* Duration */}
              <label className="flex items-center gap-2.5 rounded-2xl border-t border-slate-100 px-3.5 py-2 text-left transition-colors hover:bg-slate-50/80 sm:rounded-full sm:border-l sm:border-t-0">
                <Calendar className="h-4 w-4 shrink-0 text-indigo-500" />
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Duration
                  </span>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="5 Days"
                    className="w-full bg-transparent text-xs font-semibold text-[#0F172A] placeholder:text-slate-400 focus:outline-none sm:text-sm"
                  />
                </div>
              </label>

              {/* Budget / Style */}
              <label className="flex items-center gap-2.5 rounded-2xl border-t border-slate-100 px-3.5 py-2 text-left transition-colors hover:bg-slate-50/80 sm:rounded-full sm:border-l sm:border-t-0">
                <Wallet className="h-4 w-4 shrink-0 text-emerald-600" />
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Budget / Style
                  </span>
                  <input
                    type="text"
                    value={budgetStyle}
                    onChange={(e) => setBudgetStyle(e.target.value)}
                    placeholder="Mid-range"
                    className="w-full bg-transparent text-xs font-semibold text-[#0F172A] placeholder:text-slate-400 focus:outline-none sm:text-sm"
                  />
                </div>
              </label>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#0B132B] px-5 py-3 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#17254D] sm:rounded-full sm:py-3.5 sm:text-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                Orchestrate
              </motion.button>
            </div>
          </form>

          {/* 3 Clickable Demo Preset Chips + Live AI Mode Toggle */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            {DEMO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleChipClick(preset)}
                className="cursor-pointer rounded-full border border-white/55 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-xs backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
              >
                {preset.chipLabel}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setUseLiveBackend((prev) => !prev)}
              title="Toggle between instant interactive demo and live FastAPI + LangGraph execution"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md transition-all ${
                useLiveBackend
                  ? "border-emerald-300 bg-emerald-500/90 text-white shadow-sm"
                  : "border-white/45 bg-white/25 text-white hover:bg-white/35"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  useLiveBackend ? "bg-white animate-pulse" : "bg-emerald-300"
                }`}
              />
              {useLiveBackend ? "Live Backend: ON" : "Demo Mode (Click for Live AI)"}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Focal Airplane Visual + High-Contrast Floating Agent Cards */}
      <AirplaneVisual />
    </section>
  );
}
