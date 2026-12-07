import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { marked } from "marked";
import {
  CloudSun,
  Pin,
  RefreshCw,
  Trash2,
  Download,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Plane,
  Hotel,
  Wallet,
  Sparkles,
  CheckCircle2,
  Loader2,
  Cpu,
} from "lucide-react";
import RouteMap from "./RouteMap";

const CATEGORY_STYLES = {
  Food: "bg-amber-50 text-amber-700 ring-amber-200/80",
  Transit: "bg-sky-50 text-[#2563EB] ring-sky-200/80",
  Stay: "bg-indigo-50 text-indigo-700 ring-indigo-200/80",
  Activity: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
};

export default function TripWorkspace({
  trip,
  onUpdateTrip,
  requiresApproval = false,
  approvalRequest = "",
  onSubmitApproval,
  approvalLoading = false,
  isLiveTrip = false,
  onUpgradeToLive,
}) {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [activeStopId, setActiveStopId] = useState(null);
  const [pinnedIds, setPinnedIds] = useState({});
  const [altPointer, setAltPointer] = useState(0);
  const [inspectOpen, setInspectOpen] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setSelectedDayIdx(0);
    setActiveStopId(null);
  }, [trip?.id]);

  if (!trip) return null;

  const days = trip.days || [];
  const activeDay = days[selectedDayIdx] || days[0];
  const currency = trip.currency || "$";

  // Dynamic cost calculation based on current stops + flights/stay base
  const stopsCost = days.reduce(
    (sum, d) =>
      sum + d.stops.reduce((sSum, st) => sSum + (Number(st.cost) || 0), 0),
    0
  );
  const flightsCost = trip.budgetBreakdown?.flights || 0;
  const stayCost = trip.budgetBreakdown?.stay || 0;
  const diningCost = days.reduce(
    (sum, d) =>
      sum +
      d.stops
        .filter((s) => s.category === "Food")
        .reduce((acc, s) => acc + (Number(s.cost) || 0), 0),
    0
  );
  const activitiesCost = Math.max(
    0,
    stopsCost - diningCost -
      days.reduce(
        (sum, d) =>
          sum +
          d.stops
            .filter((s) => s.category === "Stay")
            .reduce((acc, s) => acc + (Number(s.cost) || 0), 0),
        0
      )
  );

  const totalCost = flightsCost + stayCost + diningCost + activitiesCost;
  const budgetCap = Math.max(totalCost, trip.budgetLimit || totalCost || 1);
  const underBudget = totalCost <= (trip.budgetLimit || totalCost);

  const pct = (val) => `${Math.max(4, Math.round((val / Math.max(totalCost, 1)) * 100))}%`;

  const togglePin = (stopId) => {
    setPinnedIds((prev) => ({ ...prev, [stopId]: !prev[stopId] }));
  };

  const handleRegenerateStop = (stopId) => {
    const alts = trip.alternatives || [];
    if (alts.length === 0) return;

    const replacement = alts[altPointer % alts.length];
    setAltPointer((prev) => prev + 1);

    const nextDays = days.map((d, dIdx) => {
      if (dIdx !== selectedDayIdx) return d;
      return {
        ...d,
        stops: d.stops.map((st) =>
          st.id === stopId
            ? {
                ...st,
                name: replacement.name,
                description: replacement.description,
                category: replacement.category,
                cost: replacement.cost,
                lat: replacement.lat,
                lng: replacement.lng,
              }
            : st
        ),
      };
    });

    onUpdateTrip({ ...trip, days: nextDays });
    setActiveStopId(stopId);
  };

  const handleRemoveStop = (stopId) => {
    const nextDays = days.map((d, dIdx) => {
      if (dIdx !== selectedDayIdx) return d;
      return {
        ...d,
        stops: d.stops.filter((st) => st.id !== stopId),
      };
    });
    if (activeStopId === stopId) setActiveStopId(null);
    onUpdateTrip({ ...trip, days: nextDays });
  };

  const activity = trip.agentActivity || {};

  return (
    <motion.section
      id="workspace"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="mx-auto max-w-6xl px-5 pb-20 pt-4 sm:px-8 lg:px-10"
    >
      {/* Workspace Header & Live Budget Breakdown Bar */}
      <div className="print-card-break rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.12)] sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                <Sparkles className="h-3 w-3" />
                {isLiveTrip ? "Live LangGraph + MCP Plan" : "Interactive Workspace"}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                  underBudget
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                <CheckCircle2 className="h-3 w-3" />
                {underBudget ? "Under Budget" : "Budget Fit"}
              </span>
            </div>

            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
              {trip.destination}{" "}
              <span className="font-editorial font-normal italic text-[#2563EB]">
                · {trip.duration}
              </span>
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5">
            {!isLiveTrip && onUpgradeToLive && (
              <button
                type="button"
                onClick={onUpgradeToLive}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-sky-100"
              >
                <Cpu className="h-3.5 w-3.5" />
                Sync via Live Backend
              </button>
            )}

            <button
              type="button"
              onClick={() => setInspectOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
            >
              Inspect Agent Activity
              {inspectOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0B132B] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#162347]"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </button>
          </div>
        </div>

        {/* Animated Stacked Budget Breakdown Progress Bar */}
        <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">
              Live Budget Breakdown:{" "}
              <strong className="text-sm text-[#0F172A]">
                {currency}
                {totalCost.toLocaleString()}
              </strong>{" "}
              <span className="text-slate-400">
                / {currency}
                {budgetCap.toLocaleString()} target
              </span>
            </span>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#3A7BD5]" />
                Flights {currency}
                {flightsCost.toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Stay {currency}
                {stayCost.toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Dining {currency}
                {diningCost.toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Activities {currency}
                {activitiesCost.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200/70">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: pct(flightsCost) }}
              transition={{ duration: 0.6 }}
              className="h-full bg-[#3A7BD5]"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: pct(stayCost) }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="h-full bg-indigo-500"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: pct(diningCost) }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="h-full bg-amber-400"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: pct(activitiesCost) }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="h-full bg-emerald-500"
            />
          </div>
        </div>

        {/* Collapsible Inspect Agent Activity Drawer */}
        <AnimatePresence>
          {inspectOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="no-print overflow-hidden"
            >
              <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50/50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      Multi-Agent Handoff &amp; Structured Outputs
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        activity.guardrail_allowed === false
                          ? "bg-rose-100 text-rose-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {activity.guardrail_allowed === false
                        ? "Guardrail Blocked"
                        : "Guardrail Passed"}
                    </span>
                    {typeof activity.llm_calls === "number" && (
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                        {activity.llm_calls} LLM calls
                      </span>
                    )}
                  </div>
                </div>

                {activity.supervisor_reasoning && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-700">
                    <strong className="text-[#0F172A]">Supervisor Routing: </strong>
                    {activity.supervisor_reasoning}
                  </p>
                )}

                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {[
                    {
                      icon: Plane,
                      title: "Flight Agent Output",
                      body: activity.flight_results || "Combined into itinerary summary.",
                    },
                    {
                      icon: Hotel,
                      title: "Stay & Local Gems Output",
                      body: activity.hotel_results || "Combined into itinerary summary.",
                    },
                    {
                      icon: CloudSun,
                      title: "Weather Agent Output",
                      body: activity.weather_results || "Daily forecasts aligned.",
                    },
                    {
                      icon: Wallet,
                      title: "Budget Agent Output",
                      body: activity.budget_results || "Validated within spending cap.",
                    },
                  ].map((box) => {
                    const BoxIcon = box.icon;
                    return (
                      <div
                        key={box.title}
                        className="rounded-xl border border-white bg-white/90 p-3.5 shadow-2xs"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                          <BoxIcon className="h-3.5 w-3.5 text-[#3A7BD5]" />
                          {box.title}
                        </div>
                        <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                          {box.body}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {trip.rawMarkdown && (
                  <details className="mt-4 rounded-xl border border-slate-200/70 bg-white p-3.5">
                    <summary className="cursor-pointer text-xs font-semibold text-[#0F172A]">
                      View Raw Backend Markdown Payload
                    </summary>
                    <div
                      className="itinerary-prose mt-3 text-xs"
                      dangerouslySetInnerHTML={{
                        __html: marked.parse(trip.rawMarkdown),
                      }}
                    />
                  </details>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Human-in-the-Loop Approval Banner (live backend threads) */}
        {requiresApproval && (
          <div className="no-print mt-5 rounded-2xl border border-amber-200 bg-amber-50/75 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
              <CheckCircle2 className="h-4 w-4 text-amber-600" />
              Human-in-the-Loop Draft Review
            </div>
            <p className="mt-1 text-xs font-medium text-[#0F172A]">
              {approvalRequest ||
                "Review this draft itinerary. Approve to finalize or request revisions."}
            </p>
            <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
              <input
                type="text"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Optional revision feedback (e.g., add a free evening or lower hotel tier)..."
                className="flex-1 rounded-full border border-amber-200 bg-white px-4 py-2 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#3A7BD5] focus:outline-none"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={approvalLoading}
                  onClick={() => onSubmitApproval?.(true, feedback)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0B132B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#162347] disabled:opacity-60"
                >
                  {approvalLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  Approve &amp; Finalize
                </button>
                <button
                  type="button"
                  disabled={approvalLoading || !feedback.trim()}
                  onClick={() => onSubmitApproval?.(false, feedback)}
                  className="cursor-pointer rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 disabled:opacity-50"
                >
                  Revise
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2-Column Split-Screen Workspace */}
      <div className="print-full-width mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Day-by-Day Timeline */}
        <div className="lg:col-span-7">
          {/* Day Selector Tabs + Daily Weather Pill */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {days.map((d, idx) => (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => {
                    setSelectedDayIdx(idx);
                    setActiveStopId(null);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    idx === selectedDayIdx
                      ? "bg-[#0B132B] text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-sky-50 hover:text-[#0F172A]"
                  }`}
                >
                  Day {d.day}
                </button>
              ))}
            </div>

            {activeDay?.weather && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-50/80 px-3.5 py-1.5 text-xs font-semibold text-amber-800">
                <CloudSun className="h-3.5 w-3.5 text-amber-600" />
                {activeDay.weather}
              </span>
            )}
          </div>

          {activeDay && (
            <div className="mt-4">
              <h3 className="text-lg font-semibold text-[#0F172A]">
                Day {activeDay.day}: {activeDay.title}
              </h3>

              <div className="mt-4 space-y-3">
                <AnimatePresence mode="popLayout">
                  {activeDay.stops.map((stop, idx) => {
                    const isSelected = activeStopId === stop.id;
                    const isPinned = Boolean(pinnedIds[stop.id]);
                    const catStyle =
                      CATEGORY_STYLES[stop.category] || CATEGORY_STYLES.Activity;

                    return (
                      <motion.div
                        key={stop.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                        onClick={() => setActiveStopId(stop.id)}
                        className={`print-card-break group relative cursor-pointer rounded-2xl border bg-white p-4 transition-all ${
                          isSelected
                            ? "border-[#3A7BD5] shadow-[0_12px_30px_-10px_rgba(58,123,213,0.28)] ring-1 ring-[#3A7BD5]/30"
                            : "border-slate-200/85 hover:border-sky-300 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                                isSelected
                                  ? "bg-[#0B132B] text-white"
                                  : "bg-sky-100 text-[#2563EB]"
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-bold text-[#3A7BD5]">
                                  {stop.time}
                                </span>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ring-1 ${catStyle}`}
                                >
                                  {stop.category}
                                </span>
                                {isPinned && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-white">
                                    <Pin className="h-2.5 w-2.5" />
                                    Pinned
                                  </span>
                                )}
                              </div>
                              <h4 className="mt-1 text-sm font-semibold text-[#0F172A]">
                                {stop.name}
                              </h4>
                              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                {stop.description}
                              </p>
                            </div>
                          </div>

                          <span className="shrink-0 text-xs font-bold text-[#0F172A]">
                            {stop.cost > 0 ? `${currency}${stop.cost}` : "Free"}
                          </span>
                        </div>

                        {/* Subtle Hover Actions: Pin, Regenerate Stop, Remove */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="no-print mt-3 flex flex-wrap items-center justify-end gap-1.5 border-t border-slate-100 pt-2.5 opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
                        >
                          <button
                            type="button"
                            onClick={() => togglePin(stop.id)}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              isPinned
                                ? "bg-slate-900 text-white"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                          >
                            <Pin className="h-3 w-3" />
                            {isPinned ? "Pinned" : "Pin"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRegenerateStop(stop.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-[#2563EB] transition-colors hover:bg-sky-100"
                          >
                            <RefreshCw className="h-3 w-3" />
                            Regenerate Stop
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveStop(stop.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 transition-colors hover:bg-rose-100"
                          >
                            <Trash2 className="h-3 w-3" />
                            Remove
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {activeDay.stops.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
                    All stops removed for Day {activeDay.day}. Select another day
                    or pick a preset above.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Print-only Full Multi-Day Summary for crisp PDF export */}
          <div className="print-only hidden mt-8 space-y-5">
            {days
              .filter((_, i) => i !== selectedDayIdx)
              .map((d) => (
                <div key={d.day} className="print-card-break rounded-2xl border border-slate-200 p-4">
                  <h4 className="text-sm font-bold text-[#0F172A]">
                    Day {d.day}: {d.title} ({d.weather})
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    {d.stops.map((st) => (
                      <li key={st.id}>
                        <strong>{st.time}</strong> — {st.name} ({st.category},{" "}
                        {st.cost > 0 ? `${currency}${st.cost}` : "Free"}): {st.description}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>

        {/* Right Column: Interactive Leaflet Route Map */}
        <div className="no-print lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <RouteMap
              stops={activeDay?.stops || []}
              center={trip.center}
              activeStopId={activeStopId}
              onSelectStop={setActiveStopId}
              dayNumber={activeDay?.day || 1}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
