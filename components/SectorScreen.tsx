"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Volume2,
  VolumeX,
} from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { GALAXY_SECTORS, type SectorId } from "@/data/sectors";
import { useApp } from "./LanguageContext";
import PlanetVisual from "./PlanetStage";
import AboutCharacterSheet from "./AboutCharacterSheet";
import ExperienceMissionControl from "./ExperienceMissionControl";
import SkillsGameTree from "./SkillsGameTree";
import CampusGameVault from "./CampusGameVault";
import { sfx } from "@/lib/sfx";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SectorScreen({ sectorId }: { sectorId: SectorId }) {
  const {
    locale,
    toggleLocale,
    openCvModal,
    returnToHub,
    stepSector,
    enterSector,
    sfxEnabled,
    toggleSfx,
  } = useApp();

  const sectorIndex = GALAXY_SECTORS.findIndex((s) => s.id === sectorId);
  const sector = GALAXY_SECTORS[sectorIndex] ?? GALAXY_SECTORS[0];
  const prevSector =
    GALAXY_SECTORS[(sectorIndex - 1 + GALAXY_SECTORS.length) % GALAXY_SECTORS.length];
  const nextSector = GALAXY_SECTORS[(sectorIndex + 1) % GALAXY_SECTORS.length];

  return (
    <motion.div
      key={sectorId}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="relative flex h-screen w-full flex-col overflow-hidden"
    >
      {/* Sector-Specific Nebula Aura */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${sector.glowClass}`}
      />

      {/* Giant Background Planet (hidden on experience since Mission Control has its own dedicated holographic planet stage) */}
      {sectorId !== "experience" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 z-[1] hidden -translate-y-1/2 opacity-40 lg:block xl:-right-12 xl:opacity-55"
        >
          <PlanetVisual sector={sectorId} size={460} />
        </div>
      )}

      {/* TOP BAR: Quiet Skewed Planet Jump Strip + Unified Neutral Controls */}
      <header className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-[#07070C]/85 px-6 py-3 backdrop-blur-md sm:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={returnToHub}
            className="inline-flex h-9 -skew-x-12 items-center border border-white/25 bg-[#12121D] px-3.5 text-xs font-bold italic text-white transition-colors hover:border-white hover:bg-white/10"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>Hub</span>
            </span>
          </button>

          {/* Direct 01..06 Skewed Planet Jumper */}
          <div className="hidden items-center gap-1.5 md:flex">
            {GALAXY_SECTORS.map((s) => {
              const active = s.id === sectorId;
              return (
                <button
                  key={s.id}
                  onClick={() => !active && enterSector(s.id)}
                  style={active ? { backgroundColor: s.accentHex } : undefined}
                  className={cn(
                    "h-8 -skew-x-12 border px-3 text-xs font-bold italic tabular-nums transition-colors",
                    active
                      ? "border-white text-zinc-950"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/30 hover:text-white"
                  )}
                >
                  <span className="inline-block skew-x-12">
                    {s.num} {locale === "id" ? s.labelId : s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleSfx}
            aria-label="Toggle Sound"
            className="flex h-9 w-9 -skew-x-12 items-center justify-center border border-white/15 bg-[#12121D] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
          >
            <span className="skew-x-12">
              {sfxEnabled ? <Volume2 size={15} strokeWidth={1.75} /> : <VolumeX size={15} strokeWidth={1.75} />}
            </span>
          </button>
          <button
            onClick={toggleLocale}
            className="inline-flex h-9 -skew-x-12 items-center border border-white/15 bg-[#12121D] px-3 text-xs font-semibold italic text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              <Globe size={14} strokeWidth={1.75} />
              <span className="font-mono">{locale.toUpperCase()}</span>
            </span>
          </button>
          <button
            onClick={openCvModal}
            className="inline-flex h-9 -skew-x-12 items-center border border-white bg-white px-4 text-xs font-extrabold italic text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              <FileText size={14} strokeWidth={1.75} />
              <span>CV</span>
            </span>
          </button>
        </div>
      </header>

      {/* MAIN SCROLLABLE CONTENT STAGE */}
      <div className="relative z-10 flex-1 overflow-y-auto px-4 py-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          {/* Signature Persona-Meets-Galaxy Shattered Geometric Header Banner */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative mb-8 inline-block"
          >
            {/* Offset Neon Shard Backing */}
            <div
              style={{
                background: `linear-gradient(90deg, ${sector.accentHex}, ${sector.secondaryHex})`,
                clipPath: "polygon(2% 0%, 100% 8%, 96% 100%, 0% 92%)",
              }}
              className="absolute -bottom-1.5 -right-2.5 left-2 top-1.5 opacity-85"
            />
            {/* Main Angled Cosmic Razor Banner */}
            <div
              style={{
                clipPath: "polygon(0% 4%, 98% 0%, 100% 96%, 2% 100%)",
              }}
              className="relative bg-[#0B0B16] px-7 py-3.5 ring-1 ring-white/15 sm:px-10 sm:py-4"
            >
              <div className="flex items-center gap-3">
                <span
                  style={{ color: sector.accentHex }}
                  className="font-mono text-xs font-bold tracking-[0.25em]"
                >
                  {`${sector.num} // ${sector.planetName}`}
                </span>
                <span className="h-[1px] w-8 bg-white/25" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  {personalInfo.firstName}
                </span>
              </div>
              <h1 className="mt-1 text-3xl font-black italic tracking-tight text-white sm:text-5xl">
                {locale === "id" ? sector.labelId : sector.label}
              </h1>
            </div>
          </motion.div>

          {/* SECTOR-SPECIFIC INTERACTIVE VIEW */}
          {sectorId === "about" && <AboutCharacterSheet />}
          {sectorId === "experience" && <ExperienceMissionControl />}
          {sectorId === "skills" && <SkillsGameTree />}
          {sectorId === "campus" && <CampusGameVault />}
          {sectorId === "contact" && <ContactSector />}
        </div>
      </div>

      {/* PERSISTENT BOTTOM STORY-FLOW HUD CONTROLS (Quiet Chrome + Single Next Accent) */}
      <footer className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] bg-[#07070C]/90 px-6 py-3 backdrop-blur-md sm:px-8">
        <div className="hidden items-center gap-3 sm:flex">
          <span
            style={{ color: sector.accentHex }}
            className="font-mono text-xs font-bold tabular-nums"
          >
            {sector.num} / 0{GALAXY_SECTORS.length}
          </span>
          <span className="text-xs font-semibold text-zinc-400">
            {sector.planetName} · {sector.orbitTag[locale]}
          </span>
        </div>

        <div className="ml-auto flex flex-wrap items-center gap-5">
          <button
            onClick={() => stepSector(-1)}
            className="group inline-flex items-center gap-2 transition-opacity hover:opacity-90"
          >
            <kbd className="inline-flex h-7 min-w-[1.85rem] -skew-x-12 items-center justify-center border border-white/50 bg-[#11111B] px-2 font-mono text-xs font-bold text-zinc-100">
              <span className="skew-x-12">←</span>
            </kbd>
            <span className="text-sm font-bold italic text-zinc-300 group-hover:text-white">
              <span className="hidden sm:inline">
                {locale === "id" ? prevSector.labelId : prevSector.label}
              </span>
              <span className="sm:hidden">Prev</span>
            </span>
          </button>

          <button
            onClick={() => stepSector(1)}
            className="group inline-flex items-center gap-2 transition-opacity hover:opacity-90"
          >
            <span className="text-sm font-bold italic text-white">
              <span className="hidden sm:inline">
                {locale === "id" ? nextSector.labelId : nextSector.label}
              </span>
              <span className="sm:hidden">Next</span>
            </span>
            <kbd
              style={{ backgroundColor: nextSector.accentHex }}
              className="inline-flex h-7 min-w-[1.85rem] -skew-x-12 items-center justify-center border border-white px-2 font-mono text-xs font-black text-zinc-950"
            >
              <span className="skew-x-12">→</span>
            </kbd>
          </button>

          <button
            onClick={returnToHub}
            className="group inline-flex items-center gap-2 transition-opacity hover:opacity-90"
          >
            <kbd className="inline-flex h-7 -skew-x-12 items-center justify-center border border-white/50 bg-[#11111B] px-2.5 font-mono text-xs font-bold text-zinc-100">
              <span className="skew-x-12">ESC</span>
            </kbd>
            <span className="text-sm font-bold italic text-zinc-300 group-hover:text-white">
              {locale === "id" ? "Menu galaksi" : "Galaxy hub"}
            </span>
          </button>
        </div>
      </footer>
    </motion.div>
  );
}

/* ============================================================================
   SECTOR 05 — CONTACT (BEACON-V · Persona Mail-Inspired Cosmic Comms Terminal!)
   ============================================================================ */
function ContactSector() {
  const { locale } = useApp();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  const copyValue = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      sfx.confirm();
      setCopiedKey(key);
      toast.success(
        locale === "id" ? `${label} disalin` : `${label} copied`
      );
      confetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.72 },
        colors: ["#A78BFA", "#F472B6", "#38BDF8"],
      });
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      toast.error("Copy failed");
    }
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    sfx.confirm();
    const intro = senderName.trim()
      ? `Halo Dinda, saya ${senderName.trim()}.`
      : "Halo Dinda,";
    const body = message.trim()
      ? `${intro} ${message.trim()}`
      : `${intro} saya melihat portofolio Anda dan ingin berdiskusi.`;
    window.open(
      `https://wa.me/${personalInfo.phoneRaw}?text=${encodeURIComponent(body)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSendEmail = () => {
    sfx.confirm();
    const subject = senderName.trim()
      ? `Kolaborasi — ${senderName.trim()}`
      : "Kolaborasi — Portofolio Dinda Zahra";
    const body = message.trim()
      ? `Halo Dinda,\n\n${message.trim()}`
      : "Halo Dinda,\n\nSaya tertarik berdiskusi lebih lanjut mengenai peluang kerja / proyek.";
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const channels = [
    {
      key: "email",
      label: "GMAIL",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      copyable: true,
      Icon: Mail,
    },
    {
      key: "whatsapp",
      label: "WHATSAPP",
      value: personalInfo.phone,
      href: `https://wa.me/${personalInfo.phoneRaw}`,
      copyable: true,
      Icon: MessageCircle,
    },
    {
      key: "linkedin",
      label: "LINKEDIN",
      value: `in/${personalInfo.socials.linkedinLabel}`,
      href: personalInfo.socials.linkedin,
      copyable: false,
      Icon: Linkedin,
    },
    {
      key: "github",
      label: "GITHUB",
      value: `@${personalInfo.socials.githubLabel}`,
      href: personalInfo.socials.github,
      copyable: false,
      Icon: Github,
    },
    {
      key: "instagram",
      label: "INSTAGRAM",
      value: personalInfo.socials.instagramLabel,
      href: personalInfo.socials.instagram,
      copyable: false,
      Icon: Instagram,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12">
      {/* Left: Persona-Mail Inspired Slanted Cosmic Comms Pad */}
      <div className="relative lg:col-span-6">
        <div
          style={{
            clipPath: "polygon(1% 2%, 99% 0%, 100% 98%, 0% 100%)",
          }}
          className="relative border-2 border-white/80 bg-[#090914]/95 p-6 shadow-[0_0_50px_-10px_rgba(244,114,182,0.5)]"
        >
          <div className="mb-4 flex items-baseline justify-between border-b border-white/15 pb-3">
            <span className="font-mono text-3xl font-black italic tracking-tight text-white/90">
              COMMS
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-pink-300">
              SIGNAL ACTIVE · 100%
            </span>
          </div>

          <div className="space-y-2.5">
            {channels.map(({ key, label, value, href, copyable, Icon }) => (
              <div
                key={key}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-pink-400/60 hover:bg-pink-500/10"
              >
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    href.startsWith("mailto:") ? undefined : "noopener noreferrer"
                  }
                  className="flex min-w-0 flex-1 items-center gap-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500/30 to-violet-500/30 text-pink-200">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold tracking-widest text-pink-300">
                      {label}
                    </p>
                    <p className="truncate text-sm font-semibold text-white">
                      {value}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-1.5">
                  {copyable && (
                    <button
                      onClick={() => copyValue(key, value, label)}
                      aria-label={`Copy ${label}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 hover:bg-white hover:text-zinc-950"
                    >
                      {copiedKey === key ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  )}
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      href.startsWith("mailto:") ? undefined : "noopener noreferrer"
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 hover:bg-white hover:text-zinc-950"
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Direct Transmission Composer */}
      <div className="surface-card rounded-3xl p-6 sm:p-7 lg:col-span-6">
        <h3 className="text-xl font-bold text-white">
          {locale === "id" ? "Kirim Transmisi Langsung" : "Send Direct Transmission"}
        </h3>
        <p className="mt-1 text-xs text-zinc-400">
          {locale === "id"
            ? "Terbuka untuk peran Project Manager, System Analyst, QA, dan Web Developer."
            : "Open for Project Manager, System Analyst, QA, and Web Developer opportunities."}
        </p>

        <form onSubmit={handleSendWhatsApp} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              {locale === "id" ? "Nama / Instansi" : "Name / Organization"}
            </label>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder={
                locale === "id"
                  ? "Contoh: HRD PT Teknologi..."
                  : "e.g., Recruiter at Tech Co..."
              }
              className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-pink-400/70"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              {locale === "id" ? "Pesan" : "Message"}
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                locale === "id"
                  ? "Tulis pesan, posisi, atau proyek kolaborasi Anda..."
                  : "Write your message, role, or project inquiry..."
              }
              className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-pink-400/70"
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-400 to-violet-400 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-zinc-950 transition hover:brightness-110"
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={handleSendEmail}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/15"
            >
              <Send size={14} />
              <span>Email</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
