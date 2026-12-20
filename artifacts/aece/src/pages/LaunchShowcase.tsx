import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Sparkles } from "lucide-react";
import { AeceCinematicBanner } from "@/components/brand/AeceCinematicBanner";

declare global {
  interface Window {
    __AECE_SET_TIME__?: (timeSec: number) => void;
  }
}

export function LaunchShowcase() {
  const [, navigate] = useLocation();

  const { initialTime, chromeLess } = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const rawT = params.get("t");
    const parsedT = rawT !== null ? Number(rawT) : undefined;
    const validT =
      typeof parsedT === "number" && Number.isFinite(parsedT) ? parsedT : undefined;
    const isChromeLess = params.get("chromeless") === "1";
    return { initialTime: validT, chromeLess: isChromeLess };
  }, []);

  const [controlledTime, setControlledTime] = useState<number | undefined>(initialTime);

  useEffect(() => {
    if (!chromeLess) return;
    window.__AECE_SET_TIME__ = (timeSec: number) => {
      setControlledTime(timeSec);
    };
    return () => {
      delete window.__AECE_SET_TIME__;
    };
  }, [chromeLess]);

  if (chromeLess) {
    return (
      <div className="min-h-screen w-screen bg-white flex items-center justify-center overflow-hidden">
        <div className="w-[1200px] h-[675px] overflow-hidden">
          <AeceCinematicBanner
            controlledTime={controlledTime}
            loop={false}
            showControls={false}
            chromeLess
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-white via-[#F5F3FF] to-[#ECFEFF] text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-white/85 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-violet-50 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-violet-600" />
            Back to AECE Workspace
          </button>

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-white/80 px-3.5 py-1.5 text-[11px] font-mono font-semibold text-violet-800 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan-600" />
            AECE 2.0 · PRODUCT LAUNCH MOTION PRESENTATION
          </div>
        </header>

        <main>
          <AeceCinematicBanner
            controlledTime={controlledTime}
            loop
            showControls
            onExplore={() => navigate("/")}
          />
        </main>
      </div>
    </div>
  );
}
