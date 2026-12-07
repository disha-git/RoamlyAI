import React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  CloudSun,
  Wallet,
  UserCheck,
  Plane,
  CheckCircle2,
  MapPin,
} from "lucide-react";

const TRUST_METRICS = [
  {
    icon: Cpu,
    value: "4 Specialists",
    label: "Multi-Agent Orchestration",
    tint: "bg-sky-50 text-[#2563EB]",
  },
  {
    icon: CloudSun,
    value: "Real-Time MCP",
    label: "Live Weather & Route Sync",
    tint: "bg-amber-50 text-amber-600",
  },
  {
    icon: Wallet,
    value: "Zero Overruns",
    label: "Instant Budget Optimization",
    tint: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: UserCheck,
    value: "Human-in-the-Loop",
    label: "Review & Pin Any Stop",
    tint: "bg-indigo-50 text-indigo-600",
  },
];

export default function TrustAndBento() {
  return (
    <section id="agents" className="no-print bg-white px-5 pb-16 pt-4 sm:px-8 lg:px-10">
      <div id="features" className="mx-auto max-w-6xl">
        {/* Metrics / Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200/80 bg-slate-50/75 p-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TRUST_METRICS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 rounded-2xl bg-white px-4 py-3 shadow-2xs ring-1 ring-slate-100"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.tint}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-sm font-bold tracking-tight text-[#0F172A]">
                    {item.value}
                  </p>
                  <p className="text-xs font-medium text-slate-500">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-16 max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Specialized Agent Swarm
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            Four focused agents,{" "}
            <span className="font-editorial text-4xl font-normal italic text-[#2563EB] sm:text-[2.75rem]">
              live data in sync
            </span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Each agent operates on live MCP feeds and hands structured decisions
            to the supervisor before a single day is finalized.
          </p>
        </motion.div>

        {/* 4-Card Minimalist Bento Grid with Miniature UI Previews */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Flight Agent (7 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-gradient-to-br from-sky-50/70 via-white to-white p-6 shadow-sm md:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-sky-100 px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                  Flight Agent · AviationStack MCP
                </span>
                <span className="text-xs font-medium text-emerald-600">
                  Live fare lock
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-[#0F172A]">
                Optimal air routes without tab overload
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Scores non-stop windows, layover buffers, and airport transfers
                against your arrival energy and budget cap.
              </p>
            </div>

            {/* Miniature Flight UI Preview */}
            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>ANA · NH 802</span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Best Match · $640 RT
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-bold text-[#0F172A]">SIN</p>
                  <p className="text-[11px] text-slate-500">08:15 AM</p>
                </div>
                <div className="flex flex-1 flex-col items-center">
                  <span className="text-[10px] font-medium text-slate-400">
                    6h 45m · Non-stop
                  </span>
                  <div className="relative my-1.5 flex w-full items-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#3A7BD5]" />
                    <div className="h-[1.5px] flex-1 border-t border-dashed border-sky-300" />
                    <Plane className="mx-1 h-3.5 w-3.5 text-[#3A7BD5]" />
                    <div className="h-[1.5px] flex-1 border-t border-dashed border-sky-300" />
                    <div className="h-1.5 w-1.5 rounded-full bg-[#3A7BD5]" />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-[#0F172A]">HND</p>
                  <p className="text-[11px] text-slate-500">04:00 PM</p>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Card 2: Weather Agent (5 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-gradient-to-br from-amber-50/55 via-white to-white p-6 shadow-sm md:col-span-5"
          >
            <div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-700">
                Weather Agent · OpenWeather MCP
              </span>
              <h3 className="mt-4 text-xl font-semibold text-[#0F172A]">
                Weather-synced outdoor pacing
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Automatically pairs sunny windows with coastal walks and shifts
                museums to overcast afternoons.
              </p>
            </div>

            {/* Miniature Weather Forecast UI */}
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {[
                { day: "Day 1", temp: "21°C", state: "Clear", active: true },
                { day: "Day 2", temp: "22°C", state: "Sunny", active: false },
                { day: "Day 3", temp: "19°C", state: "Breeze", active: false },
              ].map((w) => (
                <div
                  key={w.day}
                  className={`rounded-2xl border p-3 text-center ${
                    w.active
                      ? "border-amber-200 bg-amber-50/70"
                      : "border-slate-200/70 bg-white"
                  }`}
                >
                  <p className="text-[11px] font-semibold text-slate-500">
                    {w.day}
                  </p>
                  <p className="mt-1 text-base font-bold text-[#0F172A]">
                    {w.temp}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-amber-700">
                    {w.state}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Card 3: Itinerary Agent (5 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-gradient-to-br from-indigo-50/55 via-white to-white p-6 shadow-sm md:col-span-5"
          >
            <div>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-semibold text-indigo-700">
                Itinerary Agent · Tavily + Geo
              </span>
              <h3 className="mt-4 text-xl font-semibold text-[#0F172A]">
                Neighborhood-clustered timelines
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Eliminates cross-city backtracking with geographically ordered
                stops and realistic transit buffers.
              </p>
            </div>

            {/* Miniature Timeline UI Preview */}
            <div className="mt-6 space-y-2 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
              {[
                { time: "08:30", stop: "Senso-ji Temple", tag: "Activity" },
                { time: "12:00", stop: "Asakusa Unagi Lunch", tag: "Food" },
                { time: "14:45", stop: "Yanaka Old Town", tag: "Walk" },
              ].map((row, idx) => (
                <div
                  key={row.stop}
                  className="flex items-center justify-between rounded-xl bg-slate-50/80 px-3 py-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {row.time}
                    </span>
                    <span className="text-xs font-semibold text-[#0F172A]">
                      {row.stop}
                    </span>
                  </div>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-slate-200/70">
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Card 4: Budget Agent (7 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-gradient-to-br from-emerald-50/55 via-white to-white p-6 shadow-sm md:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                  Budget Agent · Cost Guardrail
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Under Budget ($160 saved)
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-[#0F172A]">
                Real-time cost guardrails across every category
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Audits flights, stays, dining, and daily tickets against your
                spending cap—flagging savings before you book.
              </p>
            </div>

            {/* Miniature Stacked Budget Bar UI */}
            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Estimated Total: <strong className="text-[#0F172A]">$1,940</strong> / $2,100 cap
                </span>
                <span className="text-xs font-semibold text-emerald-600">
                  92% utilized
                </span>
              </div>

              <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[38%] bg-[#3A7BD5]" title="Flights" />
                <div className="h-full w-[35%] bg-indigo-500" title="Stay" />
                <div className="h-full w-[16%] bg-amber-400" title="Dining" />
                <div className="h-full w-[11%] bg-emerald-500" title="Activities" />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#3A7BD5]" />
                  Flights $740
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-indigo-500" />
                  Stay $680
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  Dining $310
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Activities $210
                </span>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
