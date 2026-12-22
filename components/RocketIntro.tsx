"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "./LanguageContext";

const WARP_STREAKS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${((i * 37) % 96) + 2}%`,
  height: 45 + ((i * 29) % 110),
  delay: (i % 7) * 0.08,
  duration: 0.45 + (i % 5) * 0.1,
}));

const SMOKE_PUFFS = [
  { id: 1, x: -72, scale: 1.4, delay: 0.05 },
  { id: 2, x: -36, scale: 1.8, delay: 0.1 },
  { id: 3, x: 0, scale: 2.1, delay: 0.02 },
  { id: 4, x: 38, scale: 1.75, delay: 0.12 },
  { id: 5, x: 74, scale: 1.35, delay: 0.08 },
];

export default function RocketIntro() {
  const { showIntro, finishIntro, introKey } = useApp();

  return (
    <AnimatePresence>
      {showIntro && (
        <RocketSequence key={introKey} onFinish={finishIntro} />
      )}
    </AnimatePresence>
  );
}

function RocketSequence({ onFinish }: { onFinish: () => void }) {
  const [phase, setPhase] = useState<"ignite" | "launch" | "exit">("ignite");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      onFinish();
      return;
    }

    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setPhase("launch"), 950);
    const t2 = window.setTimeout(() => setPhase("exit"), 2050);
    const t3 = window.setTimeout(() => {
      document.body.style.overflow = "";
      onFinish();
    }, 2550);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      document.body.style.overflow = "";
    };
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "exit" ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#06060A]"
    >
          {/* Deep Space Nebula Backdrop */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(139,92,246,0.28),transparent_55%),radial-gradient(circle_at_20%_25%,rgba(236,72,153,0.18),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(56,189,248,0.14),transparent_45%)]" />

          {/* Background Distant Ringed Planet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: phase === "launch" ? 0.25 : 0.75,
              scale: phase === "launch" ? 1.15 : 1,
              y: phase === "launch" ? 120 : 0,
            }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-[12%] top-[14%] h-28 w-28 sm:h-36 sm:w-36"
          >
            <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible">
              <defs>
                <radialGradient id="introPlanetGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#DDD6FE" />
                  <stop offset="48%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#1E1B4B" />
                </radialGradient>
                <linearGradient id="introRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F472B6" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#F9A8D4" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <ellipse
                cx="90"
                cy="90"
                rx="78"
                ry="20"
                fill="none"
                stroke="url(#introRingGrad)"
                strokeWidth="7"
                transform="rotate(-22 90 90)"
                opacity="0.7"
              />
              <circle cx="90" cy="90" r="40" fill="url(#introPlanetGrad)" />
              <path
                d="M 18 118 A 78 20 -22 0 0 162 62"
                fill="none"
                stroke="url(#introRingGrad)"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* Warp Speed Star Streaks */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {WARP_STREAKS.map((s) => (
              <motion.span
                key={s.id}
                style={{ left: s.left, height: s.height }}
                initial={{ y: -140, opacity: 0 }}
                animate={
                  phase === "launch" || phase === "exit"
                    ? { y: ["0vh", "125vh"], opacity: [0, 0.85, 0] }
                    : { y: ["-10vh", "110vh"], opacity: [0, 0.25, 0] }
                }
                transition={{
                  repeat: Infinity,
                  duration: phase === "launch" ? s.duration : s.duration * 2.8,
                  delay: s.delay,
                  ease: "linear",
                }}
                className="absolute top-0 w-[2px] rounded-full bg-gradient-to-b from-transparent via-violet-300 to-white"
              />
            ))}
          </div>

          {/* Skip Button */}
          <button
            onClick={() => {
              document.body.style.overflow = "";
              onFinish();
            }}
            className="absolute right-6 top-6 z-20 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-300 backdrop-blur-md transition hover:border-violet-400/50 hover:text-white"
          >
            Skip →
          </button>

          {/* Center Launch Stage */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Rocket Assembly */}
            <motion.div
              initial={{ y: 40, scale: 0.9, opacity: 0 }}
              animate={
                phase === "ignite"
                  ? {
                      y: [0, -2, 1, -2, 0],
                      x: [-2, 2, -2.5, 2.5, -1.5, 1.5, 0],
                      scale: 1,
                      opacity: 1,
                    }
                  : {
                      y: -920,
                      x: 0,
                      scale: 1.08,
                      opacity: [1, 1, 0],
                    }
              }
              transition={
                phase === "ignite"
                  ? {
                      y: { duration: 0.22, repeat: Infinity },
                      x: { duration: 0.16, repeat: Infinity },
                      opacity: { duration: 0.45 },
                      scale: { duration: 0.45 },
                    }
                  : {
                      duration: 1.08,
                      ease: [0.55, 0.04, 0.85, 0.18],
                    }
              }
              className="relative flex flex-col items-center"
            >
              {/* Luminous Plasma Trail Behind Rocket on Launch */}
              <motion.div
                initial={{ height: 40, opacity: 0.6 }}
                animate={
                  phase === "launch"
                    ? { height: 420, opacity: [0.95, 1, 0.4] }
                    : { height: [55, 85, 65], opacity: [0.7, 1, 0.75] }
                }
                transition={
                  phase === "launch"
                    ? { duration: 0.9, ease: "easeIn" }
                    : { duration: 0.25, repeat: Infinity }
                }
                className="pointer-events-none absolute top-[156px] w-10 rounded-full bg-gradient-to-b from-white via-pink-400 to-transparent blur-[6px]"
              />

              {/* Custom Detailed SVG Spaceship DZ-01 */}
              <svg
                viewBox="0 0 140 210"
                className="relative z-10 h-44 w-32 drop-shadow-[0_0_32px_rgba(167,139,250,0.65)] sm:h-52 sm:w-36"
              >
                <defs>
                  <linearGradient id="hullGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F5F3FF" />
                    <stop offset="55%" stopColor="#DDD6FE" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                  <linearGradient id="noseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F472B6" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                  <linearGradient id="finGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#C084FC" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                  <radialGradient id="windowGrad" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#BAE6FD" />
                    <stop offset="65%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#1E3A8A" />
                  </radialGradient>
                  <linearGradient id="flameOuter" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="35%" stopColor="#FDE047" />
                    <stop offset="70%" stopColor="#F472B6" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Left & Right Swept Fins */}
                <path
                  d="M 42 108 Q 16 126 14 156 Q 32 146 46 142 Z"
                  fill="url(#finGrad)"
                />
                <path
                  d="M 98 108 Q 124 126 126 156 Q 108 146 94 142 Z"
                  fill="url(#finGrad)"
                />

                {/* Rocket Main Body */}
                <path
                  d="M 70 10 C 94 36 102 74 98 142 L 42 142 C 38 74 46 36 70 10 Z"
                  fill="url(#hullGrad)"
                />

                {/* Nose Cone Accent */}
                <path
                  d="M 70 10 C 81 23 89 38 93 52 L 47 52 C 51 38 59 23 70 10 Z"
                  fill="url(#noseGrad)"
                />

                {/* Center Fin */}
                <path d="M 67 116 L 73 116 L 75 152 L 65 152 Z" fill="#EC4899" />

                {/* Cockpit Viewport */}
                <circle
                  cx="70"
                  cy="82"
                  r="17"
                  fill="#1E1B4B"
                  stroke="#A78BFA"
                  strokeWidth="3.5"
                />
                <circle cx="70" cy="82" r="12.5" fill="url(#windowGrad)" />
                <circle cx="65" cy="77" r="3.5" fill="#FFFFFF" opacity="0.85" />

                {/* DZ Monogram Band */}
                <text
                  x="70"
                  y="114"
                  textAnchor="middle"
                  fill="#4C1D95"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  DZ-01
                </text>

                {/* Engine Nozzle */}
                <path d="M 52 142 L 88 142 L 83 156 L 57 156 Z" fill="#27272A" />

                {/* Animated Thruster Flame */}
                <motion.path
                  d="M 56 156 Q 70 206 84 156 Z"
                  fill="url(#flameOuter)"
                  animate={{
                    scaleY: phase === "launch" ? [1.2, 1.65, 1.35] : [0.85, 1.15, 0.9],
                    scaleX: [0.95, 1.08, 0.92],
                  }}
                  style={{ transformOrigin: "70px 156px" }}
                  transition={{ duration: 0.14, repeat: Infinity }}
                />
              </svg>
            </motion.div>

            {/* Launchpad Shockwave & Smoke Cloud */}
            <div className="relative -mt-3 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.4, opacity: 0 }}
                animate={
                  phase === "launch"
                    ? { scale: 2.6, opacity: [0.85, 0] }
                    : { scale: [0.85, 1.15, 0.9], opacity: [0.35, 0.7, 0.35] }
                }
                transition={
                  phase === "launch"
                    ? { duration: 0.85, ease: "easeOut" }
                    : { duration: 0.6, repeat: Infinity }
                }
                className="h-8 w-44 rounded-full bg-gradient-to-r from-violet-500/40 via-pink-400/70 to-violet-500/40 blur-xl"
              />

              {SMOKE_PUFFS.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ x: 0, y: 0, scale: 0.3, opacity: 0 }}
                  animate={
                    phase === "launch"
                      ? {
                          x: p.x * 2.2,
                          y: 26,
                          scale: p.scale * 1.6,
                          opacity: [0.65, 0],
                        }
                      : {
                          x: p.x * 0.7,
                          y: [0, 8, 2],
                          scale: [0.7, p.scale, 0.8],
                          opacity: [0.2, 0.45, 0.2],
                        }
                  }
                  transition={{
                    duration: phase === "launch" ? 0.9 : 0.7,
                    delay: p.delay,
                    repeat: phase === "launch" ? 0 : Infinity,
                  }}
                  className="pointer-events-none absolute h-12 w-12 rounded-full bg-violet-200/35 blur-md"
                />
              ))}
            </div>

            {/* Telemetry Status Text */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: phase === "exit" ? 0 : 1,
                y: phase === "launch" ? 16 : 0,
              }}
              transition={{ duration: 0.4 }}
              className="mt-8 text-center"
            >
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-violet-300">
                {phase === "ignite"
                  ? "IGNITION SEQUENCE · READY"
                  : "LIFTOFF · ENTERING ORBIT"}
              </p>
              <p className="mt-2 font-serif text-2xl italic text-white sm:text-3xl">
                Dinda Zahra Rama Sabila
              </p>
              <div className="mx-auto mt-3 h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-300"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
  );
}
