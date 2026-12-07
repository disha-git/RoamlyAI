import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, X, Lock } from "lucide-react";
import Hero from "./components/Hero";
import TrustAndBento from "./components/TrustAndBento";
import OrchestrationLoader from "./components/OrchestrationLoader";
import TripWorkspace from "./components/TripWorkspace";
import PricingAndFooter from "./components/PricingAndFooter";
import DemoModal from "./components/DemoModal";
import { DEMO_PRESETS, buildWorkspaceFromBackend } from "./data/presets";

export default function App() {
  const destinationInputRef = useRef(null);
  const workspaceAnchorRef = useRef(null);

  const [demoOpen, setDemoOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  // Active workspace state (starts preloaded with Tokyo Mid-range for instant value)
  const [activeTrip, setActiveTrip] = useState(() => DEMO_PRESETS[0]);
  const [isLiveTrip, setIsLiveTrip] = useState(false);
  const [isOrchestrating, setIsOrchestrating] = useState(false);
  const [loadingDest, setLoadingDest] = useState("Tokyo, Japan");
  const [errorMsg, setErrorMsg] = useState("");

  // Live backend HITL state
  const [threadId, setThreadId] = useState(
    () => localStorage.getItem("travel_thread_id") || null
  );
  const [requiresApproval, setRequiresApproval] = useState(false);
  const [approvalRequest, setApprovalRequest] = useState("");
  const [approvalLoading, setApprovalLoading] = useState(false);

  const scrollToTripBar = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      destinationInputRef.current?.focus();
    }, 450);
  };

  const scrollToWorkspace = () => {
    setTimeout(() => {
      workspaceAnchorRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);
  };

  const runLiveBackendRequest = async ({ destination, prompt }) => {
    setErrorMsg("");
    setLoadingDest(destination || "your trip");
    setIsOrchestrating(true);
    scrollToWorkspace();

    try {
      const response = await fetch("/api/travel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: prompt,
          thread_id: threadId,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to reach the multi-agent backend.");
      }

      if (data.thread_id) {
        setThreadId(data.thread_id);
        localStorage.setItem("travel_thread_id", data.thread_id);
      }

      const structured = buildWorkspaceFromBackend(data, prompt);
      setActiveTrip(structured);
      setIsLiveTrip(true);
      setRequiresApproval(Boolean(data.requires_approval));
      setApprovalRequest(data.approval_request || "");
    } catch (err) {
      setErrorMsg(
        err?.message ||
          "Could not reach /api/travel. Showing the interactive workspace preview below."
      );
    } finally {
      setIsOrchestrating(false);
    }
  };

  const runDemoOrchestration = (preset) => {
    setErrorMsg("");
    setRequiresApproval(false);
    setApprovalRequest("");
    setIsLiveTrip(false);
    setLoadingDest(preset.destination);
    setIsOrchestrating(true);
    scrollToWorkspace();

    setTimeout(() => {
      setActiveTrip(preset);
      setIsOrchestrating(false);
    }, 2300);
  };

  const handleSubmitTrip = ({
    destination,
    duration,
    budgetStyle,
    prompt,
    useLiveBackend,
  }) => {
    if (useLiveBackend) {
      runLiveBackendRequest({ destination, prompt });
      return;
    }

    // Match closest demo preset or synthesize instant structured trip
    const lower = destination.toLowerCase();
    const matched =
      DEMO_PRESETS.find((p) =>
        p.destination.toLowerCase().includes(lower.split(",")[0].trim())
      ) || {
        ...DEMO_PRESETS[0],
        id: `custom-${Date.now()}`,
        destination,
        duration,
        budgetStyle,
        prompt,
      };

    runDemoOrchestration({
      ...matched,
      destination,
      duration,
      budgetStyle,
      prompt,
    });
  };

  const handleSelectDemoPreset = (preset, useLiveBackend) => {
    if (useLiveBackend) {
      runLiveBackendRequest({
        destination: preset.destination,
        prompt: preset.prompt,
      });
    } else {
      runDemoOrchestration(preset);
    }
  };

  const handleSubmitApproval = async (approved, feedback) => {
    if (!threadId) return;
    setErrorMsg("");
    setApprovalLoading(true);

    try {
      const response = await fetch("/api/travel/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          thread_id: threadId,
          approved,
          feedback: (feedback || "").trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Could not resume the travel workflow.");
      }

      const structured = buildWorkspaceFromBackend(data, activeTrip?.prompt || "");
      setActiveTrip(structured);
      setRequiresApproval(Boolean(data.requires_approval));
      setApprovalRequest(data.approval_request || "");
    } catch (err) {
      setErrorMsg(err?.message || "Approval request failed.");
    } finally {
      setApprovalLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <div className="no-print">
        <Hero
          onStartPlanning={scrollToTripBar}
          onWatchDemo={() => setDemoOpen(true)}
          onSubmitTrip={handleSubmitTrip}
          onSelectDemoPreset={handleSelectDemoPreset}
          onLoginClick={() => setLoginOpen(true)}
          destinationInputRef={destinationInputRef}
        />
      </div>

      <main className="bg-white">
        <TrustAndBento />

        {/* Anchor for Orchestration Loader & Split-Screen Workspace */}
        <div ref={workspaceAnchorRef} className="scroll-mt-24 px-5 sm:px-8 lg:px-10">
          {errorMsg && (
            <div className="no-print mx-auto mb-5 flex max-w-6xl items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {isOrchestrating ? (
              <OrchestrationLoader key="loader" destination={loadingDest} />
            ) : (
              <TripWorkspace
                key={activeTrip?.id}
                trip={activeTrip}
                onUpdateTrip={setActiveTrip}
                requiresApproval={requiresApproval}
                approvalRequest={approvalRequest}
                onSubmitApproval={handleSubmitApproval}
                approvalLoading={approvalLoading}
                isLiveTrip={isLiveTrip}
                onUpgradeToLive={() =>
                  runLiveBackendRequest({
                    destination: activeTrip.destination,
                    prompt: activeTrip.prompt,
                  })
                }
              />
            )}
          </AnimatePresence>
        </div>

        <PricingAndFooter onStartPlanning={scrollToTripBar} />
      </main>

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onTryPrompt={() => runDemoOrchestration(DEMO_PRESETS[0])}
      />

      {/* Lightweight Log in Modal */}
      <AnimatePresence>
        {loginOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLoginOpen(false)}
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 text-[#2563EB]">
                    <Lock className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    Sign in to RoamlyAI
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLoginOpen(false)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                Save multi-city itineraries and sync PostgreSQL trip threads
                across devices.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setLoginOpen(false);
                }}
                className="mt-4 space-y-3"
              >
                <input
                  type="email"
                  required
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#3A7BD5] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#0B132B] py-2.5 text-xs font-semibold text-white hover:bg-[#162347]"
                >
                  Continue with Email
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
