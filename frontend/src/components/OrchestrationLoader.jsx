import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Plane,
  CloudSun,
  CalendarRange,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";

const AGENTS = [
  {
    key: "orchestrator",
    name: "Orchestrator",
    role: "Guardrails & Routing",
    icon: Cpu,
    tint: "bg-slate-900 text-white",
    doneAtMs: 500,
  },
  {
    key: "flight",
    name: "Flight Agent",
    role: "AviationStack MCP",
    icon: Plane,
    tint: "bg-sky-100 text-[#2563EB]",
    doneAtMs: 1100,
  },
  {
    key: "weather",
    name: "Weather Agent",
    role: "OpenWeather MCP",
    icon: CloudSun,
    tint: "bg-amber-100 text-amber-600",
    doneAtMs: 1650,
  },
  {
    key: "itinerary",
    name: "Itinerary Agent",
    role: "Timeline & Budget",
    icon: CalendarRange,
    tint: "bg-indigo-100 text-indigo-600",
    doneAtMs: 2200,
  },
];

export default function OrchestrationLoader({ destination = "your destination" }) {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      setElapsedMs(Date.now() - start);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const getStatus = (agent, idx) => {
    const startMs = idx === 0 ? 0 : AGENTS[idx - 1].doneAtMs - 250;
    const verifyMs = agent.doneAtMs - 250;

    if (elapsedMs >= agent.doneAtMs) return "Done";
    if (elapsedMs >= verifyMs) return "Verified";
    if (elapsedMs >= startMs) return "Searching";
    return "Searching";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-6xl rounded-[2rem] border border-sky-100 bg-white p-6 shadow-[0_24px_70px_-20px_rgba(58,123,213,0.18)] sm:p-8"
    >
      {/* Top Status Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-[#2563EB]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0F172A]">
              Live Agent Orchestration — {destination}
            </h3>
            <p className="text-xs text-slate-500">
              Coordinating specialist MCP tools, weather windows, and daily routing
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1.5 text-xs font-semibold tabular-nums text-[#2563EB]">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          {(elapsedMs / 1000).toFixed(1)}s elapsed
        </span>
      </div>

      {/* Stepper Cards Connected by Animated Dashed SVG Lines */}
      <div className="relative mt-6">
        {/* Desktop SVG Dashed Connectors */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 40"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-0 right-0 top-12 hidden h-6 w-full lg:block"
        >
          <line
            x1="140"
            y1="20"
            x2="370"
            y2="20"
            stroke="#60A5FA"
            strokeWidth="2"
            className="animate-dash-flow"
          />
          <line
            x1="390"
            y1="20"
            x2="620"
            y2="20"
            stroke="#60A5FA"
            strokeWidth="2"
            className="animate-dash-flow"
          />
          <line
            x1="640"
            y1="20"
            x2="870"
            y2="20"
            stroke="#60A5FA"
            strokeWidth="2"
            className="animate-dash-flow"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AGENTS.map((agent, idx) => {
            const Icon = agent.icon;
            const status = getStatus(agent, idx);
            const shownElapsed = (
              Math.min(elapsedMs, agent.doneAtMs) / 1000
            ).toFixed(1);

            return (
              <motion.div
                key={agent.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className={`rounded-2xl border p-4 transition-all ${
                  status === "Done"
                    ? "border-emerald-200 bg-emerald-50/35"
                    : status === "Verified"
                    ? "border-sky-200 bg-sky-50/40"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${agent.tint}`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-slate-600">
                    {shownElapsed}s
                  </span>
                </div>

                <h4 className="mt-3.5 text-sm font-semibold text-[#0F172A]">
                  {agent.name}
                </h4>
                <p className="text-[11px] font-medium text-slate-500">
                  {agent.role}
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold">
                  {status === "Done" ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Done</span>
                    </>
                  ) : status === "Verified" ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span className="text-[#2563EB]">Verified</span>
                    </>
                  ) : (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-500" />
                      <span className="text-slate-600">Searching...</span>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Skeleton Shimmer Placeholders for Split-Screen Preview */}
      <div className="mt-7 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="skeleton-shimmer h-9 w-64 rounded-full" />
          <div className="skeleton-shimmer h-24 w-full rounded-2xl" />
          <div className="skeleton-shimmer h-24 w-full rounded-2xl" />
          <div className="skeleton-shimmer h-24 w-full rounded-2xl" />
        </div>
        <div className="lg:col-span-5">
          <div className="skeleton-shimmer h-[330px] w-full rounded-3xl" />
        </div>
      </div>
    </motion.div>
  );
}
