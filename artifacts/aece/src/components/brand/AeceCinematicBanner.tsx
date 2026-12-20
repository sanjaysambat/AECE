import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Brain,
  Compass,
  Database,
  Eye,
  FlaskConical,
  GitBranch,
  History,
  Pause,
  Play,
  RotateCcw,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

export const CINEMATIC_DURATION_SECONDS = 24;

interface AeceCinematicBannerProps {
  /** Optional deterministic time in seconds [0, 24] for frame-accurate exports */
  controlledTime?: number;
  /** Whether the animation loops automatically after completing 24s */
  loop?: boolean;
  /** Optional callback when user clicks "Explore AECE 2.0" */
  onExplore?: () => void;
  /** Show playback/timeline controls below the stage */
  showControls?: boolean;
  /** Compact mode hides interactive chrome */
  chromeLess?: boolean;
}

const FRAMEWORKS = [
  {
    id: "utilitarian",
    label: "Utilitarian Ethics",
    sub: "Net Stakeholder Benefit",
    angleDeg: -90,
    radiusX: 255,
    radiusY: 168,
    accent: "#7C3AED",
    chipBg: "rgba(245, 243, 255, 0.88)",
    chipBorder: "rgba(139, 92, 246, 0.48)",
    start: 8.1,
    end: 10.1,
  },
  {
    id: "deontological",
    label: "Deontological Ethics",
    sub: "Duties, Rights & Rules",
    angleDeg: -18,
    radiusX: 270,
    radiusY: 174,
    accent: "#0891B2",
    chipBg: "rgba(236, 254, 255, 0.88)",
    chipBorder: "rgba(6, 182, 212, 0.48)",
    start: 8.75,
    end: 10.75,
  },
  {
    id: "virtue",
    label: "Virtue Ethics",
    sub: "Integrity & Moral Character",
    angleDeg: 52,
    radiusX: 252,
    radiusY: 166,
    accent: "#6D28D9",
    chipBg: "rgba(245, 243, 255, 0.88)",
    chipBorder: "rgba(124, 58, 237, 0.48)",
    start: 9.4,
    end: 11.4,
  },
  {
    id: "care",
    label: "Care Ethics",
    sub: "Empathy & Relational Impact",
    angleDeg: 128,
    radiusX: 252,
    radiusY: 166,
    accent: "#0E7490",
    chipBg: "rgba(236, 254, 255, 0.88)",
    chipBorder: "rgba(34, 211, 238, 0.50)",
    start: 10.05,
    end: 12.05,
  },
  {
    id: "contextual",
    label: "Contextual Ethics",
    sub: "Situational & Domain Fit",
    angleDeg: 198,
    radiusX: 270,
    radiusY: 174,
    accent: "#9333EA",
    chipBg: "rgba(250, 245, 255, 0.88)",
    chipBorder: "rgba(168, 85, 247, 0.48)",
    start: 10.7,
    end: 12.7,
  },
] as const;

const LEFT_MODULES = [
  { label: "Cognition Lab", icon: Brain, start: 13.8, end: 15.6 },
  { label: "Explainability Lab", icon: Eye, start: 14.3, end: 16.1 },
  { label: "Fairness Lab", icon: Scale, start: 14.8, end: 16.6 },
  { label: "Risk Intelligence", icon: Activity, start: 15.3, end: 17.1 },
  { label: "Simulation Lab", icon: Compass, start: 15.8, end: 17.6 },
] as const;

const RIGHT_MODULES = [
  { label: "Research Workbench", icon: FlaskConical, start: 14.05, end: 15.85 },
  { label: "AI System Registry", icon: Database, start: 14.55, end: 16.35 },
  { label: "Governance Center", icon: SlidersHorizontal, start: 15.05, end: 16.85 },
  { label: "Audit Trail", icon: ShieldCheck, start: 15.55, end: 17.35 },
  { label: "Decision History", icon: History, start: 16.05, end: 17.85 },
] as const;

const SCENES = [
  { id: 1, label: "Logo Reveal", time: 2.0 },
  { id: 2, label: "AI Cognition", time: 6.2 },
  { id: 3, label: "Ethical Frameworks", time: 11.5 },
  { id: 4, label: "Capabilities", time: 16.8 },
  { id: 5, label: "AECE 2.0", time: 22.0 },
] as const;

const BRAIN_SYNAPSES = [
  { d: "M -52 -16 C -34 -42, -14 -44, -6 -12", delay: 0 },
  { d: "M -56 12 C -34 2, -20 18, -8 34", delay: 0.6 },
  { d: "M -42 -36 C -22 -24, -18 -2, -38 22", delay: 1.2 },
  { d: "M 52 -16 C 34 -42, 14 -44, 6 -12", delay: 0.3 },
  { d: "M 56 12 C 34 2, 20 18, 8 34", delay: 0.9 },
  { d: "M 42 -36 C 22 -24, 18 -2, 38 22", delay: 1.5 },
  { d: "M -18 -28 C -4 -18, 4 -18, 18 -28", delay: 0.4 },
  { d: "M -22 8 C -8 16, 8 16, 22 8", delay: 1.1 },
] as const;

const BRAIN_NODES = [
  { x: -48, y: -20 },
  { x: -30, y: -40 },
  { x: -12, y: -18 },
  { x: -38, y: 18 },
  { x: -16, y: 30 },
  { x: 48, y: -20 },
  { x: 30, y: -40 },
  { x: 12, y: -18 },
  { x: 38, y: 18 },
  { x: 16, y: 30 },
] as const;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/** Smooth cubic Hermite / quintic-like S-curve for organic motion */
function easeInOutCubic(x: number): number {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(x: number): number {
  const t = clamp01(x);
  return 1 - Math.pow(1 - t, 3);
}

function progress(time: number, start: number, end: number): number {
  if (end <= start) return time >= end ? 1 : 0;
  return easeInOutCubic((time - start) / (end - start));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function AeceCinematicBanner({
  controlledTime,
  loop = true,
  onExplore,
  showControls = true,
  chromeLess = false,
}: AeceCinematicBannerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState<number>(() =>
    typeof controlledTime === "number" ? controlledTime : 0,
  );
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  const effectiveTime = useMemo(() => {
    if (typeof controlledTime === "number") {
      return Math.max(0, Math.min(CINEMATIC_DURATION_SECONDS, controlledTime));
    }
    if (prefersReducedMotion) {
      return 22.5;
    }
    return elapsed;
  }, [controlledTime, elapsed, prefersReducedMotion]);

  useEffect(() => {
    if (typeof controlledTime === "number" || prefersReducedMotion || !isPlaying) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastFrameRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      setElapsed((prev) => {
        const next = prev + dt;
        if (next >= CINEMATIC_DURATION_SECONDS) {
          if (loop) return next % CINEMATIC_DURATION_SECONDS;
          setIsPlaying(false);
          return CINEMATIC_DURATION_SECONDS;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastFrameRef.current = null;
    };
  }, [controlledTime, isPlaying, loop, prefersReducedMotion]);

  const t = effectiveTime;
  const loopAngle = (t / CINEMATIC_DURATION_SECONDS) * Math.PI * 2;

  // Gentle loop crossfade only in the final 0.55s when looping interactively
  const loopVeilOpacity =
    loop && typeof controlledTime !== "number" && !prefersReducedMotion && t > 23.45
      ? easeInOutCubic((t - 23.45) / 0.55) * 0.85
      : 0;

  // Scene 1: AECE Logo & Title reveal (0s -> 4.0s)
  const logoDraw = progress(t, 0.2, 2.5);
  const logoOpacity = progress(t, 0.1, 1.3) * (1 - progress(t, 3.8, 5.4) * 0.88);
  const logoScale = lerp(0.84, 1.0, easeOutCubic(clamp01((t - 0.1) / 2.2))) + progress(t, 3.7, 5.4) * 0.28;
  const logoOrbitDeg = t * 48;

  const titleReveal = progress(t, 0.9, 2.7);
  const subtitleReveal = progress(t, 1.5, 3.3);

  // Title gracefully glides upward as Scene 2 opens
  const headerAnchorProgress = progress(t, 3.6, 5.8);
  const titleCenterY = lerp(395, 76, headerAnchorProgress);
  const titleScale = lerp(1.0, 0.72, headerAnchorProgress);

  // Scene 2: Neural Brain & Orbital Rings (3.5s -> 8.5s)
  const brainReveal = progress(t, 3.6, 6.2);
  const brainPathDraw = progress(t, 4.0, 6.8);
  const ringsReveal = progress(t, 4.2, 6.5);

  // Subtle camera depth pullback when Frameworks (Scene 3) & Capabilities (Scene 4) integrate
  const stagePullback =
    1 -
    progress(t, 8.0, 11.2) * 0.08 -
    progress(t, 13.6, 16.5) * 0.1;

  // Center of the neural core shifts slightly down after header anchors at top
  const coreCenterX = 600;
  const coreCenterY = lerp(285, 336, headerAnchorProgress);

  // Scene 5: Final CTA & Trust Bar (19.0s -> 22.0s)
  const finalBarProgress = progress(t, 19.0, 21.6);
  const ctaProgress = progress(t, 20.0, 22.2);

  // Continuous ambient light wave phase
  const waveShift = Math.sin(loopAngle) * 18;
  const waveShiftY = Math.cos(loopAngle) * 10;

  const activeSceneIdx =
    t < 4.0 ? 0 : t < 8.3 ? 1 : t < 13.8 ? 2 : t < 19.2 ? 3 : 4;

  return (
    <div className="w-full select-none">
      <div
        onPointerMove={(e) => {
          if (prefersReducedMotion || chromeLess) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          setPointerOffset({ x: nx * 12, y: ny * 8 });
        }}
        onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
        className={`relative w-full md:aspect-[16/9] overflow-hidden bg-gradient-to-br from-white via-[#F6F3FF] to-[#ECFEFF] ${
          chromeLess
            ? "aspect-[16/9] rounded-none"
            : "rounded-3xl border border-violet-200/80 shadow-[0_32px_80px_-24px_rgba(109,40,217,0.22)]"
        }`}
      >
        {/* Continuous Ambient Light Blooms (Bright White / Lavender / Violet / Cyan) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            transform: `translate3d(${pointerOffset.x * 0.4 + waveShift * 0.5}px, ${
              pointerOffset.y * 0.4 + waveShiftY * 0.5
            }px, 0)`,
          }}
        >
          <div
            className="absolute -top-[18%] -left-[10%] h-[70%] w-[58%] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(167,139,250,0.30) 0%, rgba(237,233,254,0.18) 55%, rgba(255,255,255,0) 75%)",
            }}
          />
          <div
            className="absolute top-[18%] left-[26%] h-[68%] w-[48%] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(124,58,237,0.16) 0%, rgba(34,211,238,0.14) 52%, rgba(255,255,255,0) 75%)",
            }}
          />
          <div
            className="absolute -bottom-[18%] -right-[8%] h-[72%] w-[56%] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(34,211,238,0.26) 0%, rgba(196,181,253,0.16) 55%, rgba(255,255,255,0) 76%)",
            }}
          />
        </div>

        {/* Main 1200x675 Vector Cinematic Stage */}
        <svg
          viewBox="0 0 1200 675"
          className="relative z-10 w-full aspect-[16/9] md:h-full block"
          role="img"
          aria-label="AECE 2.0 Autonomous Ethical Cognition Engine cinematic presentation"
        >
          <defs>
            <linearGradient id="aece-light-bg-wave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
              <stop offset="32%" stopColor="#7C3AED" stopOpacity="0.28" />
              <stop offset="68%" stopColor="#06B6D4" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="aece-title-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="52%" stopColor="#5B21B6" />
              <stop offset="100%" stopColor="#0E7490" />
            </linearGradient>

            <linearGradient id="aece-violet-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="55%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>

            <radialGradient id="aece-brain-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.36" />
              <stop offset="48%" stopColor="#22D3EE" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            <pattern id="aece-fine-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#7C3AED"
                strokeOpacity="0.055"
                strokeWidth="1"
              />
            </pattern>

            <filter id="aece-soft-halo" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle parallax grid */}
          <g
            transform={`translate(${pointerOffset.x * -0.3}, ${pointerOffset.y * -0.3})`}
            opacity={0.9}
          >
            <rect x="-40" y="-40" width="1280" height="755" fill="url(#aece-fine-grid)" />
          </g>

          {/* Continuous drifting light wave curves */}
          <g opacity={0.85}>
            <path
              d={`M -40 ${470 + waveShiftY} C 260 ${410 - waveShiftY}, 520 ${540 + waveShiftY}, 840 ${440 - waveShiftY} S 1120 ${490 + waveShiftY}, 1240 ${420 - waveShiftY}`}
              fill="none"
              stroke="url(#aece-light-bg-wave)"
              strokeWidth="2.2"
            />
            <path
              d={`M -40 ${210 - waveShiftY} C 300 ${260 + waveShiftY}, 600 ${150 - waveShiftY}, 920 ${230 + waveShiftY} S 1140 ${180 - waveShiftY}, 1240 ${240 + waveShiftY}`}
              fill="none"
              stroke="url(#aece-light-bg-wave)"
              strokeWidth="1.6"
            />
          </g>

          {/* ============================================================== */}
          {/* CONNECTED CENTRAL ARCHITECTURE (Logo -> Brain -> Frameworks)   */}
          {/* ============================================================== */}
          <g
            transform={`translate(${coreCenterX + pointerOffset.x * 0.25}, ${
              coreCenterY + pointerOffset.y * 0.25
            }) scale(${stagePullback})`}
          >
            {/* Central luminous aura */}
            <circle
              cx="0"
              cy="0"
              r={190}
              fill="url(#aece-brain-aura)"
              opacity={Math.max(logoOpacity * 0.85, brainReveal)}
            />

            {/* Scene 1: AECE Hexagonal Core Logo + Orbital Light */}
            <g opacity={logoOpacity} transform={`scale(${logoScale})`}>
              <circle
                cx="0"
                cy="0"
                r="76"
                fill="rgba(255,255,255,0.82)"
                stroke="url(#aece-violet-cyan)"
                strokeWidth="2"
              />
              {/* Orbital glow dot */}
              <g transform={`rotate(${logoOrbitDeg})`}>
                <circle cx="0" cy="-76" r="5.5" fill="#06B6D4" filter="url(#aece-soft-halo)" />
              </g>
              {/* Hexagon outline */}
              <path
                d="M 0 -46 L 40 -23 L 40 23 L 0 46 L -40 23 L -40 -23 Z"
                fill="rgba(139,92,246,0.08)"
                stroke="url(#aece-violet-cyan)"
                strokeWidth="3"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - logoDraw}
              />
              {/* 6 internal spokes */}
              <path
                d="M 0 -46 L 0 -14 M 40 -23 L 12 -7 M 40 23 L 12 7 M 0 46 L 0 14 M -40 23 L -12 7 M -40 -23 L -12 -7"
                stroke="#0891B2"
                strokeWidth="2.4"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - logoDraw}
              />
              <circle
                cx="0"
                cy="0"
                r={12 * logoDraw}
                fill="url(#aece-violet-cyan)"
                filter="url(#aece-soft-halo)"
              />
            </g>

            {/* Scene 2+: Slowly Rotating Concentric Orbital Rings */}
            <g opacity={ringsReveal}>
              <g transform={`rotate(${t * -9})`}>
                <circle
                  cx="0"
                  cy="0"
                  r="108"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeOpacity="0.34"
                  strokeWidth="1.5"
                  strokeDasharray="18 10 4 10"
                />
                <circle cx="108" cy="0" r="3.5" fill="#8B5CF6" />
              </g>
              <g transform={`rotate(${t * 7})`}>
                <circle
                  cx="0"
                  cy="0"
                  r="138"
                  fill="none"
                  stroke="#06B6D4"
                  strokeOpacity="0.32"
                  strokeWidth="1.4"
                  strokeDasharray="36 14"
                />
                <circle cx="-138" cy="0" r="4" fill="#06B6D4" />
              </g>
              <g transform={`rotate(${t * -4.5})`}>
                <circle
                  cx="0"
                  cy="0"
                  r="172"
                  fill="none"
                  stroke="#7C3AED"
                  strokeOpacity="0.18"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                />
              </g>
            </g>

            {/* Scene 3: Connecting Lines & Five Ethical Frameworks */}
            {FRAMEWORKS.map((fw) => {
              const p = progress(t, fw.start, fw.end);
              const rad = (fw.angleDeg * Math.PI) / 180;
              const targetX = Math.cos(rad) * fw.radiusX;
              const targetY = Math.sin(rad) * fw.radiusY;
              const curX = lerp(targetX * 0.42, targetX, p);
              const curY = lerp(targetY * 0.42, targetY, p);
              const ctrlX = targetX * 0.52 + (targetY > 0 ? -18 : 18);
              const ctrlY = targetY * 0.52 + (targetX > 0 ? 14 : -14);

              return (
                <g key={fw.id} opacity={p}>
                  {/* Smooth curved neural tether from brain core */}
                  <path
                    d={`M ${Math.cos(rad) * 76} ${Math.sin(rad) * 76} Q ${ctrlX} ${ctrlY}, ${curX} ${curY}`}
                    fill="none"
                    stroke={fw.accent}
                    strokeOpacity="0.45"
                    strokeWidth="1.8"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={1 - p}
                  />
                  {/* Travelling signal pulse along tether */}
                  <circle
                    cx={lerp(Math.cos(rad) * 76, curX, (Math.sin(t * 2 + rad) + 1) / 2)}
                    cy={lerp(Math.sin(rad) * 76, curY, (Math.sin(t * 2 + rad) + 1) / 2)}
                    r="2.8"
                    fill={fw.accent}
                    opacity={p * 0.85}
                  />

                  {/* Framework Glass Pill */}
                  <g transform={`translate(${curX}, ${curY}) scale(${lerp(0.88, 1, p)})`}>
                    <rect
                      x="-96"
                      y="-24"
                      width="192"
                      height="48"
                      rx="14"
                      fill={fw.chipBg}
                      stroke={fw.chipBorder}
                      strokeWidth="1.4"
                    />
                    <circle cx="-74" cy="0" r="6" fill={fw.accent} opacity="0.22" />
                    <circle cx="-74" cy="0" r="3" fill={fw.accent} />
                    <text
                      x="-60"
                      y="-3"
                      fill="#1E1B4B"
                      fontFamily="'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
                      fontSize="12.5"
                      fontWeight="700"
                    >
                      {fw.label}
                    </text>
                    <text
                      x="-60"
                      y="13"
                      fill="#475569"
                      fontFamily="'Inter', system-ui, sans-serif"
                      fontSize="10"
                      fontWeight="500"
                    >
                      {fw.sub}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Scene 2+: Glowing Holographic Neural Brain at Center */}
            <g opacity={brainReveal} transform={`scale(${lerp(0.76, 1.0, brainReveal)})`}>
              {/* Frosted glass sphere behind brain */}
              <circle
                cx="0"
                cy="0"
                r="82"
                fill="rgba(255,255,255,0.86)"
                stroke="url(#aece-violet-cyan)"
                strokeWidth="2"
              />
              {/* Left & right brain hemispheres */}
              <path
                d="M -4 -52 C -26 -54, -56 -40, -60 -16 C -64 4, -54 22, -44 34 C -36 44, -20 52, -4 48 Z"
                fill="rgba(139,92,246,0.11)"
                stroke="#7C3AED"
                strokeWidth="2.2"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - brainPathDraw}
              />
              <path
                d="M 4 -52 C 26 -54, 56 -40, 60 -16 C 64 4, 54 22, 44 34 C 36 44, 20 52, 4 48 Z"
                fill="rgba(6,182,212,0.11)"
                stroke="#0891B2"
                strokeWidth="2.2"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - brainPathDraw}
              />
              {/* Neural pathways */}
              {BRAIN_SYNAPSES.map((synapse, idx) => {
                const pulse = 0.45 + 0.55 * ((Math.sin(t * 2.2 + synapse.delay * 2) + 1) / 2);
                return (
                  <path
                    key={idx}
                    d={synapse.d}
                    fill="none"
                    stroke={idx % 2 === 0 ? "#8B5CF6" : "#06B6D4"}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeOpacity={0.35 + pulse * 0.55}
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={1 - brainPathDraw}
                  />
                );
              })}
              {/* Synaptic nodes */}
              {BRAIN_NODES.map((node, idx) => {
                const glowR = 2.6 + 1.1 * ((Math.sin(t * 2.6 + idx) + 1) / 2);
                return (
                  <circle
                    key={idx}
                    cx={node.x}
                    cy={node.y}
                    r={glowR * brainPathDraw}
                    fill={idx < 5 ? "#7C3AED" : "#06B6D4"}
                  />
                );
              })}
              {/* Central core spark */}
              <circle
                cx="0"
                cy="-2"
                r={7 + Math.sin(t * 2.5) * 1.4}
                fill="url(#aece-violet-cyan)"
                filter="url(#aece-soft-halo)"
              />
            </g>
          </g>

          {/* ============================================================== */}
          {/* SCENE 4: Left & Right Holographic Telemetry Connecting Lines   */}
          {/* ============================================================== */}
          <g opacity={progress(t, 14.0, 17.6)}>
            {LEFT_MODULES.map((mod, idx) => {
              const p = progress(t, mod.start, mod.end);
              const y = 224 + idx * 59;
              return (
                <path
                  key={mod.label}
                  d={`M 220 ${y} C 315 ${y}, 365 ${coreCenterY}, 472 ${coreCenterY}`}
                  fill="none"
                  stroke="#8B5CF6"
                  strokeOpacity={0.24 * p}
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
              );
            })}
            {RIGHT_MODULES.map((mod, idx) => {
              const p = progress(t, mod.start, mod.end);
              const y = 224 + idx * 59;
              return (
                <path
                  key={mod.label}
                  d={`M 980 ${y} C 885 ${y}, 835 ${coreCenterY}, 728 ${coreCenterY}`}
                  fill="none"
                  stroke="#06B6D4"
                  strokeOpacity={0.26 * p}
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
              );
            })}
          </g>

          {/* ============================================================== */}
          {/* SCENE 1 -> 5: Dominant AECE 2.0 Title Lockup (Moves smoothly)  */}
          {/* ============================================================== */}
          <g
            transform={`translate(600, ${titleCenterY}) scale(${titleScale})`}
            textAnchor="middle"
          >
            <g opacity={titleReveal} transform={`translate(0, ${(1 - titleReveal) * 18})`}>
              <text
                x="0"
                y="0"
                fill="url(#aece-title-gradient)"
                fontFamily="'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
                fontSize="68"
                fontWeight="800"
                letterSpacing="-1.5"
              >
                AECE <tspan fill="#0891B2">2.0</tspan>
              </text>
            </g>
            <g opacity={subtitleReveal} transform={`translate(0, ${(1 - subtitleReveal) * 14})`}>
              <text
                x="0"
                y="34"
                fill="#4C1D95"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
                fontSize="16.5"
                fontWeight="600"
                letterSpacing="3.4"
              >
                AUTONOMOUS ETHICAL COGNITION ENGINE
              </text>
            </g>
          </g>
        </svg>

        {/* ============================================================== */}
        {/* SCENE 4: Responsive Glassmorphic Module Wings (HTML Overlay)   */}
        {/* ============================================================== */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden md:flex items-center justify-between px-5 lg:px-7">
          {/* Left 5 Modules */}
          <div className="flex flex-col gap-2.5 w-[178px] lg:w-[202px] mt-4">
            {LEFT_MODULES.map((mod) => {
              const p = progress(t, mod.start, mod.end);
              const Icon = mod.icon;
              return (
                <div
                  key={mod.label}
                  className="flex items-center gap-2.5 rounded-xl border border-violet-200/80 bg-white/75 px-3 py-2 backdrop-blur-md shadow-[0_8px_24px_-10px_rgba(124,58,237,0.22)]"
                  style={{
                    opacity: p,
                    transform: `translate3d(${(1 - p) * -28}px, 0, 0) scale(${lerp(0.95, 1, p)})`,
                  }}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[11.5px] font-semibold text-slate-800 truncate">
                    {mod.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right 5 Modules */}
          <div className="flex flex-col gap-2.5 w-[178px] lg:w-[202px] mt-4">
            {RIGHT_MODULES.map((mod) => {
              const p = progress(t, mod.start, mod.end);
              const Icon = mod.icon;
              return (
                <div
                  key={mod.label}
                  className="flex items-center gap-2.5 rounded-xl border border-cyan-200/85 bg-white/75 px-3 py-2 backdrop-blur-md shadow-[0_8px_24px_-10px_rgba(8,145,178,0.22)]"
                  style={{
                    opacity: p,
                    transform: `translate3d(${(1 - p) * 28}px, 0, 0) scale(${lerp(0.95, 1, p)})`,
                  }}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-100 text-cyan-700">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[11.5px] font-semibold text-slate-800 truncate">
                    {mod.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Stacked Capabilities + Final Presentation (no overlap on small viewports) */}
        {!chromeLess && (
          <div className="relative z-20 flex md:hidden flex-col gap-3 px-3.5 pb-4 pt-1">
            <div
              className="grid grid-cols-2 gap-1.5"
              style={{ opacity: progress(t, 13.8, 17.5) }}
            >
              {[...LEFT_MODULES, ...RIGHT_MODULES].map((mod) => {
                const Icon = mod.icon;
                const p = progress(t, mod.start, mod.end);
                return (
                  <div
                    key={mod.label}
                    className="flex items-center gap-1.5 rounded-lg border border-violet-200/80 bg-white/85 px-2 py-1.5 text-[10.5px] font-semibold text-slate-800 backdrop-blur-sm"
                    style={{ opacity: p }}
                  >
                    <Icon className="h-3 w-3 shrink-0 text-violet-600" />
                    <span className="truncate">{mod.label}</span>
                  </div>
                );
              })}
            </div>

            <div
              className="flex flex-col items-center gap-2 rounded-2xl border border-violet-200/90 bg-white/90 px-3 py-2.5 text-center backdrop-blur-md shadow-[0_10px_28px_-12px_rgba(91,33,182,0.22)]"
              style={{ opacity: finalBarProgress }}
            >
              <span className="font-mono text-[9.5px] font-semibold tracking-[0.11em] text-violet-900">
                LOCAL-FIRST AI | EXPLAINABLE | FAIR | AUDITABLE | GOVERNED
              </span>
              {onExplore ? (
                <button
                  type="button"
                  onClick={onExplore}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-[0_6px_20px_-4px_rgba(124,58,237,0.55)] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Explore AECE 2.0
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <a
                  href="https://aece-platform-a44j.onrender.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-[0_6px_20px_-4px_rgba(124,58,237,0.55)]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Explore AECE 2.0
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-600 break-all">
                <GitBranch className="h-3 w-3 shrink-0 text-cyan-600" />
                https://aece-platform-a44j.onrender.com/
              </span>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SCENE 5: Desktop Final Product Presentation Bar & CTA          */}
        {/* ============================================================== */}
        <div
          className="hidden md:flex absolute inset-x-4 bottom-3 sm:bottom-4 z-30 flex-col items-center gap-2"
          style={{
            opacity: finalBarProgress,
            transform: `translate3d(0, ${(1 - finalBarProgress) * 16}px, 0)`,
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-2xl border border-violet-200/90 bg-white/85 px-3.5 py-2 sm:px-5 sm:py-2.5 backdrop-blur-md shadow-[0_14px_38px_-14px_rgba(91,33,182,0.28)]">
            <span className="font-mono text-[9.5px] sm:text-[11px] font-semibold tracking-[0.14em] text-violet-900 text-center">
              LOCAL-FIRST AI <span className="text-cyan-600">|</span> EXPLAINABLE{" "}
              <span className="text-cyan-600">|</span> FAIR{" "}
              <span className="text-cyan-600">|</span> AUDITABLE{" "}
              <span className="text-cyan-600">|</span> GOVERNED
            </span>

            <div
              className="flex items-center gap-2.5"
              style={{
                opacity: ctaProgress,
                transform: `scale(${lerp(0.94, 1, ctaProgress)})`,
              }}
            >
              {onExplore ? (
                <button
                  type="button"
                  onClick={onExplore}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(124,58,237,0.55)] transition hover:brightness-110 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Explore AECE 2.0
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <a
                  href="https://aece-platform-a44j.onrender.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(124,58,237,0.55)] transition hover:brightness-110"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Explore AECE 2.0
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <span className="hidden lg:inline-flex items-center gap-1 font-mono text-[10.5px] text-slate-600">
                <GitBranch className="h-3 w-3 text-cyan-600" />
                https://aece-platform-a44j.onrender.com/
              </span>
            </div>
          </div>
        </div>

        {/* Gentle Loop Veil */}
        {loopVeilOpacity > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 bg-white"
            style={{ opacity: loopVeilOpacity }}
          />
        )}
      </div>

      {/* Optional Playback & Scene Scrubbing Controls */}
      {showControls && !chromeLess && typeof controlledTime !== "number" && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200/70 bg-white/80 px-4 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (elapsed >= CINEMATIC_DURATION_SECONDS) {
                  setElapsed(0);
                }
                setIsPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-700 transition cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => {
                setElapsed(0);
                setIsPlaying(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-violet-50 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay
            </button>
            <span className="ml-1 font-mono text-xs text-slate-500">
              {t.toFixed(1)}s / {CINEMATIC_DURATION_SECONDS}s
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  setElapsed(scene.time);
                  setIsPlaying(true);
                }}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                  activeSceneIdx === idx
                    ? "bg-violet-600 text-white shadow-sm"
                    : "bg-violet-50 text-violet-800 hover:bg-violet-100"
                }`}
              >
                {scene.id}. {scene.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
