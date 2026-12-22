"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  FileText,
  Globe,
  Rocket,
  Volume2,
  VolumeX,
} from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { GALAXY_SECTORS } from "@/data/sectors";
import { useApp } from "./LanguageContext";
import PlanetVisual from "./PlanetStage";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function GalaxyHub() {
  const {
    locale,
    toggleLocale,
    openCvModal,
    replayIntro,
    selectedIndex,
    setSelectedIndex,
    enterSector,
    sfxEnabled,
    toggleSfx,
  } = useApp();

  const currentSector = GALAXY_SECTORS[selectedIndex] ?? GALAXY_SECTORS[0];

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-6 py-6 sm:px-8 lg:h-screen lg:px-12 lg:py-8">
      {/* Subtle Single-Tone Sector Atmosphere Wash (quiet background so planet & avatar lead) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSector.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${currentSector.glowClass}`}
        />
      </AnimatePresence>

      {/* Cruising Mini Spaceship across the Galaxy Hub */}
      <motion.div
        initial={{ x: "-10vw", y: "72vh", opacity: 0 }}
        animate={{
          x: ["-10vw", "112vw"],
          y: ["74vh", "16vh"],
          opacity: [0, 0.85, 0.85, 0],
        }}
        transition={{
          duration: 10.5,
          repeat: Infinity,
          repeatDelay: 5.5,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-0 top-0 z-[2] hidden items-center md:flex"
      >
        <div className="h-[2px] w-32 -rotate-[22deg] rounded-full bg-gradient-to-l from-white/90 via-violet-300/60 to-transparent" />
        <svg
          viewBox="0 0 48 48"
          className="-ml-2 h-6 w-6 rotate-[68deg]"
        >
          <path d="M24 4 C31 12 33 24 31 36 L17 36 C15 24 17 12 24 4 Z" fill="#F5F3FF" />
          <path d="M24 4 C28 9 30 14 31 18 L17 18 C18 14 20 9 24 4 Z" fill="#EC4899" />
          <path d="M16 27 L9 36 L17 34 Z" fill="#A78BFA" />
          <path d="M32 27 L39 36 L31 34 Z" fill="#A78BFA" />
          <circle cx="24" cy="24" r="4" fill="#38BDF8" />
        </svg>
      </motion.div>

      {/* Giant Left Watermark Sector Number */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 top-1/2 z-[1] hidden -translate-y-1/2 select-none lg:block"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={currentSector.num}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 0.06, y: 0 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="block font-mono text-[20rem] font-black leading-none tracking-tighter tabular-nums text-white"
          >
            {currentSector.num}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* TOP HUD BAR: Disciplined Skewed Nameplate + Quiet Neutral Action Plates + One Primary CTA */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-4">
        {/* Left: Crisp Skewed Wordmark Nameplate (Clean, zero logo clutter) */}
        <div className="-skew-x-12 pl-1">
          <p className="text-lg font-extrabold italic tracking-tight text-white sm:text-2xl">
            DINDA ZAHRA{" "}
            <span className="font-semibold text-zinc-400">RAMA SABILA</span>
          </p>
          <div className="mt-1 flex items-center gap-3">
            <div
              style={{ backgroundColor: currentSector.accentHex }}
              className="h-[2px] w-28 transition-colors duration-300 sm:w-36"
            />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400">
              {currentSector.planetName}
            </span>
          </div>
        </div>

        {/* Right: Quiet Unified Neutral Skewed Controls + Single High-Contrast Primary CTA */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={toggleSfx}
            title={sfxEnabled ? "Mute SFX (M)" : "Unmute SFX (M)"}
            className="inline-flex h-9 -skew-x-12 items-center border border-white/15 bg-[#11111B]/85 px-3 text-xs font-semibold italic text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              {sfxEnabled ? (
                <Volume2 size={15} strokeWidth={1.75} />
              ) : (
                <VolumeX size={15} strokeWidth={1.75} className="text-zinc-500" />
              )}
              <span className="hidden sm:inline">{sfxEnabled ? "SFX" : "Mute"}</span>
            </span>
          </button>

          <button
            onClick={replayIntro}
            title="Replay Rocket Launch (R)"
            className="inline-flex h-9 -skew-x-12 items-center border border-white/15 bg-[#11111B]/85 px-3.5 text-xs font-semibold italic text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              <Rocket size={15} strokeWidth={1.75} />
              <span>{locale === "id" ? "Roket" : "Launch"}</span>
            </span>
          </button>

          <button
            onClick={toggleLocale}
            className="inline-flex h-9 -skew-x-12 items-center border border-white/15 bg-[#11111B]/85 px-3 text-xs font-semibold italic text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              <Globe size={15} strokeWidth={1.75} />
              <span className="font-mono">{locale.toUpperCase()}</span>
            </span>
          </button>

          <button
            onClick={openCvModal}
            className="inline-flex h-9 -skew-x-12 items-center border border-white bg-white px-4 text-xs font-extrabold italic text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              <FileText size={15} strokeWidth={1.75} />
              <span>{locale === "id" ? "Lihat CV" : "Resume"}</span>
            </span>
          </button>
        </div>
      </header>

      {/* MAIN STAGE: Left Angled Persona-Style Menu + Right Character & Planet Stage */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 py-4 md:grid-cols-12 md:gap-4 lg:gap-6 lg:py-6">
        {/* LEFT COLUMN: Angled Kinetic Menu Stack (01 -> 06) */}
        <nav
          aria-label="Galaxy Sector Navigation"
          className="order-2 relative flex flex-col items-start justify-center gap-2 md:order-1 md:col-span-6 lg:pl-8"
        >
          <p className="mb-1 font-mono text-xs text-zinc-400">
            {locale === "id"
              ? "Pilih planet untuk menjelajahi portofolio"
              : "Select a planet to explore the portfolio"}
          </p>

          {GALAXY_SECTORS.map((sector, idx) => {
            const isSelected = idx === selectedIndex;
            const displayLabel = locale === "id" ? sector.labelId : sector.label;
            return (
              <motion.button
                key={sector.id}
                onMouseEnter={() => setSelectedIndex(idx)}
                onFocus={() => setSelectedIndex(idx)}
                onClick={() => enterSector(sector.id)}
                animate={{
                  x: isSelected ? 20 : sector.offsetX * 0.35,
                  scale: isSelected ? 1.03 : 0.97,
                  rotate: isSelected ? sector.rotation * 0.45 : sector.rotation * 0.65,
                }}
                transition={{ duration: 0.24, ease: EASE }}
                className="group relative flex w-full max-w-[480px] items-center gap-4 px-5 py-2.5 text-left focus:outline-none sm:py-3"
              >
                {/* Signature Active Sector Slash (THE single high-energy accent on left) */}
                {isSelected ? (
                  <motion.div
                    layoutId="galaxy-menu-slash"
                    transition={{ duration: 0.26, ease: EASE }}
                    style={{
                      background: `linear-gradient(100deg, ${sector.accentHex} 0%, ${sector.secondaryHex} 68%, #F8FAFC 100%)`,
                      clipPath: "polygon(3% 0%, 100% 4%, 96% 100%, 0% 94%)",
                    }}
                    className="absolute inset-0 -z-10"
                  />
                ) : (
                  <div
                    style={{
                      clipPath: "polygon(3% 0%, 100% 4%, 96% 100%, 0% 94%)",
                    }}
                    className="absolute inset-0 -z-10 border border-white/[0.06] bg-white/[0.02] transition-colors group-hover:bg-white/[0.06]"
                  />
                )}

                <span
                  className={`font-mono text-sm font-bold tabular-nums sm:text-base ${
                    isSelected ? "text-zinc-950" : "text-zinc-500"
                  }`}
                >
                  {sector.num}
                </span>

                <span
                  className={`flex-1 text-2xl font-black italic tracking-tight md:text-2xl lg:text-[2.6rem] lg:leading-none ${
                    isSelected
                      ? "text-zinc-950"
                      : "text-white/85 group-hover:text-white"
                  }`}
                >
                  {displayLabel}
                </span>

                <span
                  className={`hidden font-mono text-[10px] font-semibold uppercase tracking-widest sm:inline-flex ${
                    isSelected ? "text-zinc-900" : "text-zinc-500"
                  }`}
                >
                  {sector.planetName}
                </span>

                {isSelected && (
                  <ArrowRight
                    size={20}
                    strokeWidth={2}
                    className="shrink-0 text-zinc-950"
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* RIGHT COLUMN: Hero Moment — Large Unobstructed Anime Character + Live Orbiting Planet */}
        <div className="order-1 relative flex flex-col items-center justify-center md:order-2 md:col-span-6">
          {/* Quiet Star-Map Compass Rings */}
          <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-dashed border-white/10 animate-spin-slower sm:h-[380px] sm:w-[380px] lg:h-[480px] lg:w-[480px]" />
          <div className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-white/[0.07] animate-spin-reverse sm:h-[310px] sm:w-[310px] lg:h-[390px] lg:w-[390px]" />

          {/* Composite Character + Planet Stage (Pure Persona-style open composition) */}
          <div className="relative flex h-[300px] w-full max-w-[520px] items-end justify-center sm:h-[380px] md:h-[440px] lg:h-[520px]">
            <div className="pointer-events-none absolute right-0 top-2 z-[1] scale-75 sm:scale-95 lg:right-4 lg:top-6 lg:scale-110">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSector.id}
                  initial={{ opacity: 0, scale: 0.72, rotate: -14 }}
                  animate={{ opacity: 0.96, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.15, rotate: 12 }}
                  transition={{ duration: 0.36, ease: EASE }}
                >
                  <PlanetVisual sector={currentSector.id} size={310} />
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              onClick={() => enterSector(currentSector.id)}
              title={
                locale === "id"
                  ? `Masuk ke ${currentSector.planetName}`
                  : `Enter ${currentSector.planetName}`
              }
              className="relative z-10 h-[300px] w-[230px] cursor-pointer sm:h-[380px] sm:w-[290px] md:h-[440px] md:w-[340px] lg:h-[520px] lg:w-[400px]"
              style={{
                filter: "drop-shadow(0 18px 36px rgba(0, 0, 0, 0.7))",
              }}
            >
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                fill
                priority
                sizes="(max-width: 640px) 230px, (max-width: 1024px) 340px, 400px"
                className="object-contain object-bottom"
              />
            </motion.div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#07070C] via-[#07070C]/55 to-transparent" />
          </div>
        </div>
      </div>

      {/* BOTTOM HUD: Clean Constellation Orbit Track + Disciplined Game Keycap Prompts */}
      <footer className="relative z-20 flex flex-wrap items-center justify-between gap-4 pt-2">
        {/* Constellation Star-Map Orbit Track */}
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-xs font-semibold tabular-nums text-zinc-400 sm:inline-block">
            {currentSector.num} / 0{GALAXY_SECTORS.length}
          </span>
          <div className="relative flex items-center gap-3 px-1">
            <div className="pointer-events-none absolute inset-x-2 top-1/2 h-[1px] -translate-y-1/2 bg-white/15" />
            {GALAXY_SECTORS.map((s, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Select ${s.label}`}
                  className="group relative z-10 flex items-center justify-center p-1"
                >
                  <span
                    style={{
                      backgroundColor: active ? s.accentHex : "#161624",
                      borderColor: active ? "#FFFFFF" : "rgba(255,255,255,0.28)",
                    }}
                    className={`block rounded-full border-2 transition-transform duration-200 ${
                      active
                        ? "h-3.5 w-3.5 scale-110"
                        : "h-2.5 w-2.5 group-hover:scale-125 group-hover:border-white/70"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Disciplined Game Keycap Prompts (Unified neutral keys + single active accent on ENTER) */}
        <div className="flex flex-wrap items-center gap-5 sm:gap-6">
          <span className="hidden items-center gap-2 sm:inline-flex">
            <kbd className="inline-flex h-7 min-w-[2.2rem] -skew-x-12 items-center justify-center border border-white/60 bg-[#11111B] px-2 font-mono text-xs font-bold text-zinc-100">
              <span className="skew-x-12">↑ ↓</span>
            </kbd>
            <span className="text-sm font-bold italic text-zinc-200">
              {locale === "id" ? "Pilih orbit" : "Select"}
            </span>
          </span>

          <button
            onClick={() => enterSector(currentSector.id)}
            className="group inline-flex items-center gap-2 transition-opacity hover:opacity-90"
          >
            <kbd
              style={{ backgroundColor: currentSector.accentHex }}
              className="inline-flex h-7 -skew-x-12 items-center justify-center border border-white px-2.5 font-mono text-xs font-black text-zinc-950"
            >
              <span className="skew-x-12">ENTER</span>
            </kbd>
            <span className="text-sm font-bold italic text-white">
              {locale === "id" ? "Masuk planet" : "Confirm"}
            </span>
          </button>

          <button
            onClick={openCvModal}
            className="group inline-flex items-center gap-2 transition-opacity hover:opacity-90"
          >
            <kbd className="inline-flex h-7 min-w-[1.85rem] -skew-x-12 items-center justify-center border border-white/50 bg-[#11111B] px-2 font-mono text-xs font-bold text-zinc-100">
              <span className="skew-x-12">C</span>
            </kbd>
            <span className="text-sm font-bold italic text-zinc-200 group-hover:text-white">
              CV
            </span>
          </button>

          <button
            onClick={replayIntro}
            className="group hidden items-center gap-2 transition-opacity hover:opacity-90 md:inline-flex"
          >
            <kbd className="inline-flex h-7 min-w-[1.85rem] -skew-x-12 items-center justify-center border border-white/50 bg-[#11111B] px-2 font-mono text-xs font-bold text-zinc-100">
              <span className="skew-x-12">R</span>
            </kbd>
            <span className="text-sm font-bold italic text-zinc-200 group-hover:text-white">
              {locale === "id" ? "Roket" : "Launch"}
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
}
