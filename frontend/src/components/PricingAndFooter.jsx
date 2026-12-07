import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { RoamlyLogo } from "./Navbar";

const TIERS = [
  {
    name: "Explorer",
    priceMonthly: "$0",
    priceYearly: "$0",
    description: "Everything you need to test multi-agent trip planning.",
    features: [
      "Up to 5 AI itineraries per month",
      "Flight, stay & weather agent orchestration",
      "Human-in-the-loop draft revisions",
      "One-click PDF & Markdown export",
    ],
    cta: "Start Planning Free",
    highlighted: false,
  },
  {
    name: "Voyager Pro",
    priceMonthly: "$19",
    priceYearly: "$15",
    description: "Unlimited autonomous orchestration for frequent flyers.",
    features: [
      "Unlimited multi-agent trip plans",
      "Live AviationStack & weather monitoring",
      "Multi-city route & budget optimization",
      "Persistent PostgreSQL trip threads",
    ],
    cta: "Plan a Trip",
    highlighted: true,
  },
  {
    name: "Concierge Team",
    priceMonthly: "$49",
    priceYearly: "$39",
    description: "Built for executive assistants, agencies, and group travel.",
    features: [
      "Shared team itinerary workspace",
      "Custom policy & budget guardrails",
      "Priority MCP tool execution",
      "Dedicated concierge API endpoints",
    ],
    cta: "Start Team Trial",
    highlighted: false,
  },
];

export default function PricingAndFooter({ onStartPlanning }) {
  const [annual, setAnnual] = useState(true);

  return (
    <>
      <section id="pricing" className="no-print relative z-10 px-5 pb-24 pt-12 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Simple Pricing
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Clear skies,{" "}
              <span className="font-editorial text-4xl font-normal italic text-[#2563EB] sm:text-[2.75rem]">
                transparent fares
              </span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Start free with our full multi-agent pipeline and upgrade only when
              you travel more.
            </p>

            {/* Billing Toggle */}
            <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  !annual
                    ? "bg-[#0B132B] text-white"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  annual
                    ? "bg-[#0B132B] text-white"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                Annual <span className="text-sky-300 ml-1">−20%</span>
              </button>
            </div>
          </motion.div>

          {/* Pricing Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TIERS.map((tier, idx) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={`flex flex-col justify-between rounded-3xl p-7 transition-all ${
                  tier.highlighted
                    ? "border-2 border-[#3A7BD5] bg-gradient-to-b from-sky-50/90 to-white shadow-[0_24px_60px_-15px_rgba(58,123,213,0.25)]"
                    : "border border-slate-200/80 bg-white shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-[#0F172A]">
                      {tier.name}
                    </h3>
                    {tier.highlighted && (
                      <span className="rounded-full bg-[#3A7BD5] px-3 py-0.5 text-[11px] font-semibold text-white">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight text-[#0F172A]">
                      {annual ? tier.priceYearly : tier.priceMonthly}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      /month
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm text-slate-600">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs font-medium text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3A7BD5]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onStartPlanning}
                  className={`mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition-colors ${
                    tier.highlighted
                      ? "bg-[#0B132B] text-white hover:bg-[#162347]"
                      : "bg-sky-50 text-[#0F172A] hover:bg-sky-100"
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Minimalist Footer */}
      <footer className="no-print border-t border-slate-100 bg-white px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#3A7BD5] to-[#60A5FA]">
              <RoamlyLogo className="h-6 w-6" />
            </div>
            <div>
              <span className="text-sm font-bold text-[#0F172A]">RoamlyAI</span>
              <p className="text-[11px] text-slate-500">
                Autonomous Multi-Agent Travel Planning
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-500">
            <a href="#features" className="hover:text-[#0F172A]">
              Features
            </a>
            <a href="#agents" className="hover:text-[#0F172A]">
              AI Agents
            </a>
            <a href="#itineraries" className="hover:text-[#0F172A]">
              Itineraries
            </a>
            <a href="#pricing" className="hover:text-[#0F172A]">
              Pricing
            </a>
          </div>

          <p className="text-xs text-slate-400">
            Powered by LangGraph, MCP, FastAPI &amp; Gemini
          </p>
        </div>
      </footer>
    </>
  );
}
