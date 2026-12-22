"use client";

import { motion } from "framer-motion";
import type { SectorId } from "@/data/sectors";

interface PlanetVisualProps {
  sector: SectorId;
  size?: number;
  className?: string;
}

/**
 * Six bespoke, richly animated 3D-shaded SVG cosmic worlds —
 * one distinct living planet for each Galaxy Sector.
 */
export default function PlanetVisual({
  sector,
  size = 340,
  className = "",
}: PlanetVisualProps) {
  return (
    <motion.div
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ width: size, height: size }}
      className={`relative select-none ${className}`}
    >
      {sector === "about" && (
        /* ASTRAEA-I: Iconic Violet-Rose Ringed Saturn World */
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full overflow-visible drop-shadow-[0_0_65px_rgba(167,139,250,0.5)]"
        >
          <defs>
            <radialGradient id="p-about-body" cx="30%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FDF4FF" />
              <stop offset="28%" stopColor="#C4B5FD" />
              <stop offset="65%" stopColor="#7C3AED" />
              <stop offset="94%" stopColor="#2E1065" />
              <stop offset="100%" stopColor="#090418" />
            </radialGradient>
            <linearGradient id="p-about-ring" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EC4899" stopOpacity="0.1" />
              <stop offset="25%" stopColor="#F472B6" stopOpacity="0.92" />
              <stop offset="52%" stopColor="#E9D5FF" stopOpacity="1" />
              <stop offset="80%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          <motion.circle
            cx="160"
            cy="160"
            r="116"
            fill="rgba(167,139,250,0.12)"
            animate={{ scale: [0.95, 1.07, 0.95], opacity: [0.5, 0.9, 0.5] }}
            style={{ transformOrigin: "160px 160px" }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <ellipse
            cx="160"
            cy="160"
            rx="145"
            ry="38"
            fill="none"
            stroke="url(#p-about-ring)"
            strokeWidth="15"
            transform="rotate(-21 160 160)"
            opacity="0.72"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="120"
            ry="28"
            fill="none"
            stroke="#F5D0FE"
            strokeWidth="1.5"
            strokeDasharray="9 7"
            transform="rotate(-21 160 160)"
            opacity="0.55"
          />
          <circle cx="160" cy="160" r="76" fill="url(#p-about-body)" />
          <motion.g
            animate={{ x: [-6, 6, -6] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M 92 136 Q 160 116 228 136"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M 90 166 Q 160 150 230 166"
              fill="none"
              stroke="rgba(249,168,212,0.26)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M 104 192 Q 160 180 216 192"
              fill="none"
              stroke="rgba(165,243,252,0.22)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </motion.g>
          <path
            d="M 24 212 A 145 38 -21 0 0 296 108"
            fill="none"
            stroke="url(#p-about-ring)"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <motion.g
            animate={{ x: [0, 22, 0, -22, 0], y: [0, -14, -22, -6, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <circle cx="268" cy="96" r="12" fill="#F9A8D4" />
            <circle cx="264" cy="92" r="4" fill="#FFFFFF" opacity="0.75" />
          </motion.g>
        </svg>
      )}

      {sector === "experience" && (
        /* KRONOS-II: Deep Indigo & Cyan Tech-Ringed Gas Giant */
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full overflow-visible drop-shadow-[0_0_65px_rgba(99,102,241,0.55)]"
        >
          <defs>
            <radialGradient id="p-exp-body" cx="32%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="32%" stopColor="#6366F1" />
              <stop offset="70%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#050816" />
            </radialGradient>
            <linearGradient id="p-exp-ring" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.1" />
              <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#818CF8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <motion.circle
            cx="160"
            cy="160"
            r="128"
            fill="none"
            stroke="rgba(56,189,248,0.3)"
            strokeWidth="1.5"
            strokeDasharray="8 8"
            animate={{ rotate: 360 }}
            style={{ transformOrigin: "160px 160px" }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          />
          <ellipse
            cx="160"
            cy="160"
            rx="142"
            ry="32"
            fill="none"
            stroke="url(#p-exp-ring)"
            strokeWidth="10"
            transform="rotate(18 160 160)"
            opacity="0.7"
          />
          <circle cx="160" cy="160" r="82" fill="url(#p-exp-body)" />
          <motion.g
            animate={{ x: [5, -5, 5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M 88 144 Q 160 128 232 144"
              fill="none"
              stroke="rgba(125,211,252,0.34)"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M 92 178 Q 160 164 228 178"
              fill="none"
              stroke="rgba(165,180,252,0.28)"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </motion.g>
          <path
            d="M 25 116 A 142 32 18 0 0 295 204"
            fill="none"
            stroke="url(#p-exp-ring)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <motion.circle
            cx="54"
            cy="106"
            r="10"
            fill="#38BDF8"
            animate={{ scale: [0.88, 1.18, 0.88] }}
            style={{ transformOrigin: "54px 106px" }}
            transition={{ duration: 3.4, repeat: Infinity }}
          />
        </svg>
      )}

      {sector === "skills" && (
        /* NEBULA-IV: Magenta-Cyan Crystal Planet with Rotating Gyroscope Rings */
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full overflow-visible drop-shadow-[0_0_65px_rgba(232,121,249,0.5)]"
        >
          <defs>
            <radialGradient id="p-skill-body" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FAF5FF" />
              <stop offset="30%" stopColor="#E879F9" />
              <stop offset="68%" stopColor="#701A75" />
              <stop offset="100%" stopColor="#1E072E" />
            </radialGradient>
          </defs>
          <motion.circle
            cx="160"
            cy="160"
            r="134"
            fill="none"
            stroke="rgba(232,121,249,0.4)"
            strokeWidth="2"
            strokeDasharray="16 10"
            animate={{ rotate: 360 }}
            style={{ transformOrigin: "160px 160px" }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="160"
            cy="160"
            r="112"
            fill="none"
            stroke="rgba(56,189,248,0.45)"
            strokeWidth="2"
            strokeDasharray="6 10"
            animate={{ rotate: -360 }}
            style={{ transformOrigin: "160px 160px" }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="160" cy="160" r="76" fill="url(#p-skill-body)" />
          <polygon
            points="160,104 204,160 160,216 116,160"
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="2"
          />
          <circle cx="160" cy="160" r="24" fill="rgba(125,211,252,0.35)" />
        </svg>
      )}

      {sector === "campus" && (
        /* LUMINA-V: Golden Starlight Sun-Planet with Orbiting Stars */
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full overflow-visible drop-shadow-[0_0_65px_rgba(251,191,36,0.5)]"
        >
          <defs>
            <radialGradient id="p-camp-body" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="34%" stopColor="#FBBF24" />
              <stop offset="70%" stopColor="#DB2777" />
              <stop offset="100%" stopColor="#3B0764" />
            </radialGradient>
          </defs>
          <motion.circle
            cx="160"
            cy="160"
            r="118"
            fill="rgba(251,191,36,0.14)"
            animate={{ scale: [0.92, 1.1, 0.92] }}
            style={{ transformOrigin: "160px 160px" }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.g
            animate={{ rotate: 360 }}
            style={{ transformOrigin: "160px 160px" }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="160"
              cy="160"
              r="130"
              fill="none"
              stroke="rgba(253,224,71,0.35)"
              strokeWidth="1.5"
              strokeDasharray="6 12"
            />
            <circle cx="160" cy="30" r="10" fill="#FDE047" />
            <circle cx="272" cy="224" r="8" fill="#F472B6" />
            <circle cx="48" cy="224" r="7" fill="#C4B5FD" />
          </motion.g>
          <circle cx="160" cy="160" r="78" fill="url(#p-camp-body)" />
          <path
            d="M 102 150 Q 160 132 218 150"
            fill="none"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </svg>
      )}

      {sector === "contact" && (
        /* BEACON-VI: Deep-Space Comms Relay & Wormhole Portal */
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full overflow-visible drop-shadow-[0_0_65px_rgba(244,114,182,0.55)]"
        >
          <defs>
            <radialGradient id="p-comms-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="28%" stopColor="#F472B6" />
              <stop offset="68%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#090418" stopOpacity="0" />
            </radialGradient>
          </defs>
          {[68, 98, 128].map((r, i) => (
            <motion.circle
              key={r}
              cx="160"
              cy="160"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? "rgba(244,114,182,0.45)" : "rgba(167,139,250,0.45)"}
              strokeWidth="2"
              strokeDasharray={i === 1 ? "12 8" : "4 6"}
              animate={{
                scale: [0.92, 1.08, 0.92],
                rotate: i % 2 === 0 ? 360 : -360,
              }}
              style={{ transformOrigin: "160px 160px" }}
              transition={{
                scale: { duration: 3 + i, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 16 + i * 6, repeat: Infinity, ease: "linear" },
              }}
            />
          ))}
          <circle cx="160" cy="160" r="64" fill="url(#p-comms-core)" />
          <motion.circle
            cx="160"
            cy="160"
            r="26"
            fill="#FFFFFF"
            opacity="0.85"
            animate={{ scale: [0.85, 1.15, 0.85] }}
            style={{ transformOrigin: "160px 160px" }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        </svg>
      )}
    </motion.div>
  );
}
