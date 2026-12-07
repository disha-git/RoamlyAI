import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ShieldCheck, Plane, Hotel, CloudSun, Sparkles } from "lucide-react";

const DEMO_STEPS = [
  {
    icon: ShieldCheck,
    title: "Input Guardrail & Constraint Parser",
    status: "Verified · 0.3s",
    detail: "Extracted destination: Tokyo · Duration: 5 days · Budget ceiling: $2,200.",
  },
  {
    icon: Plane,
    title: "Flight & Route Agent (AviationStack MCP)",
    status: "Best fare locked · 1.1s",
    detail: "Matched non-stop ANA NH802 departure with $482 savings over average fare.",
  },
  {
    icon: Hotel,
    title: "Stay & Local Gems Agent (Tavily MCP)",
    status: "Curated · 1.6s",
    detail: "Selected boutique Shibuya stay + 9 walkable cafes, museums, and dining spots.",
  },
  {
    icon: CloudSun,
    title: "Real-Time Concierge & Weather Sync",
    status: "Plan Ready · 2.1s",
    detail: "Forecast shows clear 22°C skies; scheduled Kamakura coastal day for Day 4.",
  },
];

export default function DemoModal({ open, onClose, onTryPrompt }) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (!open) {
      setStepIndex(0);
      return;
    }
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev < DEMO_STEPS.length - 1 ? prev + 1 : prev));
    }, 950);
    return () => clearInterval(timer);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-white/30 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                  <Sparkles className="h-3 w-3" />
                  Live Orchestration Walkthrough
                </span>
                <h3 className="mt-2.5 text-xl font-semibold text-[#0F172A]">
                  How RoamlyAI builds a trip in 2.1 seconds
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close demo"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Simulated Prompt */}
            <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50/70 px-4 py-3 text-xs font-medium text-[#0F172A]">
              <span className="text-slate-500">Prompt: </span>
              “Plan a 5-day Tokyo trip from Singapore with non-stop flights,
              Shibuya boutique stay, and local food gems under $2,200.”
            </div>

            {/* Animated Agent Steps */}
            <div className="mt-5 space-y-3">
              {DEMO_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const active = idx <= stepIndex;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0.35 }}
                    animate={{ opacity: active ? 1 : 0.35 }}
                    className={`flex items-start gap-3.5 rounded-2xl border p-3.5 transition-colors ${
                      active
                        ? "border-sky-200 bg-white shadow-xs"
                        : "border-slate-100 bg-slate-50/60"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        active
                          ? "bg-[#3A7BD5] text-white"
                          : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-[#0F172A]">
                          {step.title}
                        </p>
                        {active && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                            <CheckCircle2 className="h-3 w-3" />
                            {step.status}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{step.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStepIndex(0)}
                className="cursor-pointer text-xs font-semibold text-slate-500 hover:text-[#0F172A]"
              >
                Replay sequence
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTryPrompt(
                    "Plan a 5-day Tokyo trip from Singapore with non-stop flights, Shibuya boutique stay, and local food gems under $2,200."
                  );
                }}
                className="cursor-pointer rounded-full bg-[#0B132B] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#162347]"
              >
                Try This Prompt Live
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
