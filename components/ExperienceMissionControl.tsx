"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Crosshair,
  ExternalLink,
  Github,
  MapPin,
  Radio,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";
import { useApp } from "./LanguageContext";
import { sfx } from "@/lib/sfx";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type CampaignFilter = "all" | "internship" | "project";

interface CampaignMission {
  id: string;
  num: string;
  missionNo: string;
  codeName: string;
  category: "internship" | "project";
  categoryLabel: { id: string; en: string };
  role: { id: string; en: string };
  company: string;
  location: string;
  duration: { id: string; en: string };
  status: string;
  accentHex: string;
  secondaryHex: string;
  cardBg: string;
  previewImg?: string;
  liveUrl?: string;
  repoUrl?: string;
  objective: { id: string; en: string };
  responsibilities: { id: string[]; en: string[] };
  achievements: { id: string[]; en: string[] };
  techUsed: string[];
  rewards: string[];
  orbitTelemetry: { sector: string; sync: string; type: string };
}

const CAMPAIGN_MISSIONS: CampaignMission[] = [
  {
    id: "kronos-ii",
    num: "01",
    missionNo: "MISSION 01",
    codeName: "Operation KRONOS-II",
    category: "internship",
    categoryLabel: { id: "Magang Industri", en: "Internship" },
    role: { id: "Project Manager Intern", en: "Project Manager Intern" },
    company: "PT Indi Technology Internasional",
    location: "Indonesia",
    duration: { id: "Feb 2026 – Jul 2026", en: "Feb 2026 – Jul 2026" },
    status: "COMPLETED",
    accentHex: "#38BDF8",
    secondaryHex: "#6366F1",
    cardBg: "from-[#0C2644] via-[#101C3B] to-[#080B19]",
    objective: {
      id: "Menganalisis kebutuhan bisnis bersama stakeholder, menyusun cetak biru sistem & produk (PRD/TRD), mengawal kualitas rilis melalui pengujian end-to-end (UAT, SIT, API), hingga menyusun dokumentasi implementasi produksi.",
      en: "Align business requirements with stakeholders, author product & technical blueprints (PRD/TRD), safeguard release quality via end-to-end testing (UAT, SIT, API), and deliver production handover documentation.",
    },
    responsibilities: {
      id: [
        "Menganalisis kebutuhan bisnis bersama stakeholder dan menyusun Product Requirement Document (PRD) serta Technical Requirement Document (TRD) sebagai acuan pengembangan aplikasi.",
        "Merancang artefak analisis sistem meliputi ERD, Activity Diagram, User Flow, dan Wireframe untuk mendukung implementasi sistem.",
        "Menyusun dan melaksanakan User Acceptance Testing (UAT), System Integration Testing (SIT), Manual Testing, dan API Testing menggunakan Postman.",
        "Mendokumentasikan bug, melakukan koordinasi dengan developer selama proses perbaikan, serta memastikan seluruh issue telah terselesaikan melalui retesting.",
        "Menyusun dokumentasi implementasi meliputi User Access Review (UAR), Post Implementation Review (PIR), Program Transfer File (PTF), Installation Instruction, dan Manual Book.",
      ],
      en: [
        "Analyzed business requirements with stakeholders and authored Product Requirement Documents (PRD) and Technical Requirement Documents (TRD).",
        "Designed system analysis artifacts including ERD, Activity Diagrams, User Flows, and Wireframes to support clean system implementation.",
        "Planned and executed User Acceptance Testing (UAT), System Integration Testing (SIT), Manual Testing, and API Testing using Postman.",
        "Documented defects, coordinated with developers during fixes, and verified full closure through structured retesting.",
        "Authored implementation handover docs including UAR, PIR, PTF, Installation Instructions, and Manual Books.",
      ],
    },
    achievements: {
      id: [
        "Menjembatani komunikasi bisnis dan tim teknis dari tahap spesifikasi hingga serah terima produksi.",
        "Memastikan seluruh temuan bug terverifikasi tuntas melalui siklus dokumentasi & retesting UAT/SIT.",
        "Menyelesaikan paket dokumentasi rilis lengkap (PRD, TRD, UAR, PIR, PTF, Installation Guide & Manual Book).",
      ],
      en: [
        "Bridged business stakeholders and engineering teams from specification through production release.",
        "Verified closure of reported defects across structured UAT, SIT, and Postman API retesting cycles.",
        "Delivered complete enterprise rollout documentation package (PRD, TRD, UAR, PIR, PTF & Manual Book).",
      ],
    },
    techUsed: [
      "Postman",
      "Figma",
      "Notion",
      "ERD & UML",
      "Google Workspace",
      "Microsoft Office",
    ],
    rewards: [
      "Business Analysis",
      "PRD",
      "TRD",
      "ERD",
      "Activity Diagram",
      "User Flow",
      "Wireframe",
      "UAT",
      "SIT",
      "API Testing",
      "Documentation",
      "Stakeholder Management",
    ],
    orbitTelemetry: {
      sector: "KRONOS-II",
      sync: "100%",
      type: "PM · QA · SYS-ANALYSIS",
    },
  },
  {
    id: "genesis-i",
    num: "02",
    missionNo: "MISSION 02",
    codeName: "Operation GENESIS-I",
    category: "internship",
    categoryLabel: { id: "Magang Industri", en: "Internship" },
    role: {
      id: "Software Developer Intern",
      en: "Software Developer Intern",
    },
    company: "PT Data Kusuma Sinergi",
    location: "Jakarta, Indonesia",
    duration: { id: "Jan 2023 – Feb 2023", en: "Jan 2023 – Feb 2023" },
    status: "COMPLETED",
    accentHex: "#C084FC",
    secondaryHex: "#EC4899",
    cardBg: "from-[#2D144D] via-[#1C1236] to-[#0A0817]",
    objective: {
      id: "Mengembangkan fitur aplikasi web perusahaan menggunakan Laravel, menerjemahkan desain antarmuka Figma ke tampilan responsif, serta mengintegrasikan REST API dan database MySQL.",
      en: "Develop production web features using Laravel, translate Figma UI specifications into responsive Bootstrap interfaces, and integrate REST APIs with MySQL databases.",
    },
    responsibilities: {
      id: [
        "Mengembangkan fitur website menggunakan Laravel berdasarkan kebutuhan pengguna.",
        "Mengimplementasikan antarmuka responsif dari desain Figma menggunakan Bootstrap.",
        "Mengintegrasikan REST API dan MySQL untuk mendukung pertukaran data antar sistem.",
      ],
      en: [
        "Developed custom website features using Laravel based on user requirements.",
        "Implemented responsive user interfaces directly from Figma designs using Bootstrap.",
        "Integrated REST APIs and MySQL to enable reliable data exchange across systems.",
      ],
    },
    achievements: {
      id: [
        "Berhasil mengonversi rancangan Figma menjadi antarmuka web responsif siap pakai.",
        "Menghubungkan layanan frontend dan backend secara mulus melalui REST API & MySQL.",
        "Membangun fondasi kuat dalam praktik pengembangan perangkat lunak di lingkungan industri.",
      ],
      en: [
        "Delivered responsive web interfaces translated directly from Figma mockups.",
        "Connected frontend and backend services smoothly via REST API and MySQL integration.",
        "Built a solid engineering foundation inside a collaborative industry software team.",
      ],
    },
    techUsed: ["Laravel", "PHP", "Bootstrap", "Figma", "REST API", "MySQL"],
    rewards: [
      "Laravel Development",
      "PHP",
      "Responsive UI",
      "Figma to Code",
      "Bootstrap",
      "REST API Integration",
      "MySQL Database",
      "Web Architecture",
    ],
    orbitTelemetry: {
      sector: "GENESIS-I",
      sync: "100%",
      type: "FULL-STACK · LARAVEL",
    },
  },
  {
    id: "solaris-iii",
    num: "03",
    missionNo: "MISSION 03",
    codeName: "Operation SOLARIS-III",
    category: "project",
    categoryLabel: { id: "Proyek Live", en: "Live Project" },
    role: { id: "Frontend Developer", en: "Frontend Developer" },
    company: "Pijar Berdaya Indonesia",
    location: "Remote · Production",
    duration: { id: "2025 · Live", en: "2025 · Live" },
    status: "COMPLETED",
    accentHex: "#34D399",
    secondaryHex: "#0EA5E9",
    cardBg: "from-[#0B3A35] via-[#0E2430] to-[#070E17]",
    previewImg: "/images/projects/pbi.png",
    liveUrl: "https://pijarberdaya.id/",
    objective: {
      id: "Membangun portal beasiswa dan sistem registrasi responsif menggunakan Next.js & TypeScript dengan fitur Autosave dan Dynamic Rendering Components.",
      en: "Build a responsive scholarship platform and multi-step registration system using Next.js & TypeScript with Autosave and Dynamic Rendering Components.",
    },
    responsibilities: {
      id: [
        "Mengembangkan sistem registrasi dan landing page responsif menggunakan Next.js.",
        "Mengimplementasikan fitur Autosave dan Dynamic Rendering Components untuk berbagai tipe input.",
        "Mengintegrasikan REST API untuk sinkronisasi data aplikasi.",
      ],
      en: [
        "Developed responsive scholarship landing page and registration workflow with Next.js.",
        "Implemented Autosave and Dynamic Rendering Components supporting diverse input types.",
        "Integrated REST APIs for reliable application data synchronization.",
      ],
    },
    achievements: {
      id: [
        "Rilis produksi aktif di pijarberdaya.id dengan pengalaman formulir anti-hilang progres.",
        "Arsitektur komponen dinamis yang mudah diperluas untuk kebutuhan registrasi beasiswa.",
      ],
      en: [
        "Shipped live production platform at pijarberdaya.id with zero-data-loss Autosave forms.",
        "Built extensible dynamic form components tailored to multi-type applicant data.",
      ],
    },
    techUsed: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    rewards: [
      "Next.js App Router",
      "TypeScript",
      "Autosave Engine",
      "Dynamic Rendering",
      "Tailwind CSS",
      "REST API Sync",
    ],
    orbitTelemetry: {
      sector: "SOLARIS-III",
      sync: "100%",
      type: "FRONTEND · NEXT.JS",
    },
  },
  {
    id: "navasena-iv",
    num: "04",
    missionNo: "MISSION 04",
    codeName: "Operation NAVASENA-IV",
    category: "project",
    categoryLabel: { id: "Proyek Live", en: "Live Project" },
    role: { id: "Project Manager", en: "Project Manager" },
    company: "Asvada",
    location: "Bandung · Vercel",
    duration: { id: "2025 · Live", en: "2025 · Live" },
    status: "COMPLETED",
    accentHex: "#FBBF24",
    secondaryHex: "#F472B6",
    cardBg: "from-[#472912] via-[#2B152B] to-[#0D0814]",
    previewImg: "/images/projects/asvada.png",
    liveUrl: "https://asvada-navasena.vercel.app/",
    repoUrl: "https://github.com/dindazahrars/Asvada",
    objective: {
      id: "Memimpin pengembangan aplikasi rekomendasi resep berbasis Agile (Scrum) dari perencanaan hingga deployment, mencakup Google Auth, favorit, dan pembersihan dataset.",
      en: "Lead Agile (Scrum) delivery of a data-driven recipe recommendation app from sprint planning to Vercel deployment, including Google Auth, favorites, and dataset cleaning.",
    },
    responsibilities: {
      id: [
        "Memimpin pengembangan proyek menggunakan metodologi Agile (Scrum) dari tahap perencanaan hingga deployment.",
        "Mengembangkan fitur Google Authentication, sistem rekomendasi resep, serta penyimpanan resep favorit.",
        "Melakukan pengumpulan dan pembersihan dataset untuk meningkatkan kualitas data aplikasi.",
      ],
      en: [
        "Led end-to-end project delivery using Agile (Scrum) from planning to Vercel deployment.",
        "Developed Google Authentication, nutrition-based recipe recommendation, and saved favorites.",
        "Collected and cleaned recipe datasets to improve recommendation accuracy and data quality.",
      ],
    },
    achievements: {
      id: [
        "Berhasil merilis aplikasi live di asvada-navasena.vercel.app berbasis Supabase & PostgreSQL.",
        "Meningkatkan kualitas data rekomendasi melalui kurasi dan pembersihan dataset terstruktur.",
      ],
      en: [
        "Shipped production web app on Vercel backed by Supabase & PostgreSQL.",
        "Elevated recommendation quality through structured dataset curation and cleaning.",
      ],
    },
    techUsed: ["Next.js", "PostgreSQL", "Supabase", "Tailwind CSS", "Git", "Vercel"],
    rewards: [
      "Agile Scrum",
      "Project Leadership",
      "Google Auth",
      "Data Cleaning",
      "PostgreSQL",
      "Supabase",
      "Vercel Deploy",
    ],
    orbitTelemetry: {
      sector: "NAVASENA-IV",
      sync: "100%",
      type: "AGILE PM · SUPABASE",
    },
  },
];

export default function ExperienceMissionControl() {
  const { locale } = useApp();
  const [filter, setFilter] = useState<CampaignFilter>("all");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [openedMissionId, setOpenedMissionId] = useState<string | null>(null);

  const visibleMissions =
    filter === "all"
      ? CAMPAIGN_MISSIONS
      : CAMPAIGN_MISSIONS.filter((m) => m.category === filter);

  const safeIdx = Math.min(selectedIdx, Math.max(0, visibleMissions.length - 1));
  const highlighted = visibleMissions[safeIdx] ?? CAMPAIGN_MISSIONS[0];
  const activeDetail =
    CAMPAIGN_MISSIONS.find((m) => m.id === openedMissionId) ?? null;

  const stepHighlight = (delta: number) => {
    if (visibleMissions.length <= 1) return;
    sfx.hover();
    setSelectedIdx(
      (safeIdx + delta + visibleMissions.length) % visibleMissions.length
    );
  };

  const openMission = (m: CampaignMission) => {
    sfx.confirm();
    sfx.warp();
    setOpenedMissionId(m.id);
  };

  const closeMission = () => {
    sfx.back();
    setOpenedMissionId(null);
  };

  const stepDetailMission = (delta: number) => {
    if (!activeDetail) return;
    const idx = visibleMissions.findIndex((m) => m.id === activeDetail.id);
    const next =
      (idx + delta + visibleMissions.length) % visibleMissions.length;
    sfx.confirm();
    setSelectedIdx(next);
    setOpenedMissionId(visibleMissions[next].id);
  };

  // Capture keyboard inside Mission Select & Mission Detail cleanly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (openedMissionId) {
        if (e.key === "Escape") {
          e.stopPropagation();
          e.preventDefault();
          sfx.back();
          setOpenedMissionId(null);
        }
        return;
      }

      if (e.key === "ArrowRight") {
        e.stopPropagation();
        e.preventDefault();
        sfx.hover();
        setSelectedIdx((p) => (p + 1) % visibleMissions.length);
      } else if (e.key === "ArrowLeft") {
        e.stopPropagation();
        e.preventDefault();
        sfx.hover();
        setSelectedIdx(
          (p) => (p - 1 + visibleMissions.length) % visibleMissions.length
        );
      } else if (e.key === "Enter") {
        e.stopPropagation();
        e.preventDefault();
        const m = visibleMissions[safeIdx];
        if (m) {
          sfx.confirm();
          sfx.warp();
          setOpenedMissionId(m.id);
        }
      }
    };
    window.addEventListener("keydown", onKey, { capture: true });
    return () => window.removeEventListener("keydown", onKey, { capture: true });
  }, [openedMissionId, visibleMissions, safeIdx]);

  const filterTabs: { id: CampaignFilter; label: { id: string; en: string } }[] = [
    { id: "all", label: { id: "Mission Select", en: "Mission Select" } },
    { id: "internship", label: { id: "Internships", en: "Internships" } },
    { id: "project", label: { id: "Project Ops", en: "Project Ops" } },
  ];

  return (
    <div className="space-y-5 pb-8">
      <AnimatePresence mode="wait">
        {!activeDetail ? (
          /* ================================================================
             STAGE 1: SLANTED PARALLELOGRAM MISSION SELECT CAROUSEL
             (Click / Select any Mission Card to open full Mission Control Dossier!)
             ================================================================ */
          <motion.div
            key="mission-carousel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0E1E]/85 p-5 backdrop-blur-xl sm:p-7"
          >
            {/* Dynamic Ambient Bottom Glow matching highlighted mission */}
            <div
              style={{
                background: `radial-gradient(ellipse at 50% 100%, ${highlighted.accentHex}28 0%, transparent 65%)`,
              }}
              className="pointer-events-none absolute inset-0 transition-all duration-500"
            />

            {/* Top Console Bar: [LB] Filter Tabs [RB] (Matches Reference!) */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="hidden rounded border border-white/25 bg-white/5 px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-300 sm:inline-block">
                  LB
                </span>
                {filterTabs.map((t) => {
                  const active = t.id === filter;
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        sfx.hover();
                        setFilter(t.id);
                        setSelectedIdx(0);
                      }}
                      className={cn(
                        "relative -skew-x-12 px-4 py-1.5 text-xs font-bold italic transition-colors",
                        active
                          ? "bg-gradient-to-r from-sky-400/85 to-cyan-300/85 text-zinc-950"
                          : "text-zinc-400 hover:text-white"
                      )}
                    >
                      <span className="inline-block skew-x-12">
                        {t.label[locale]}
                      </span>
                    </button>
                  );
                })}
                <span className="hidden rounded border border-white/25 bg-white/5 px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-300 sm:inline-block">
                  RB
                </span>
              </div>

              <span className="font-mono text-xs font-semibold tabular-nums text-sky-300">
                Missions completed: {visibleMissions.length}/{visibleMissions.length}
              </span>
            </div>

            {/* Sub-header Prompt */}
            <div className="relative z-10 mt-5 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {locale === "id"
                  ? "Select mission to inspect"
                  : "Select mission to inspect"}
              </h2>
              <span className="font-mono text-xs text-zinc-400">
                {locale === "id"
                  ? "Klik kartu misi untuk membuka detail lengkap"
                  : "Click any mission card to open full dossier"}
              </span>
            </div>

            {/* HORIZONTAL SLANTED MISSION CARDS ROW + < > CAROUSEL ARROWS */}
            <div className="relative z-10 my-8 flex items-center justify-center gap-2 sm:gap-4">
              {/* Left Arrow */}
              <button
                onClick={() => stepHighlight(-1)}
                aria-label="Previous Mission Card"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0E1326]/90 text-zinc-200 transition-colors hover:border-cyan-400 hover:bg-cyan-400/20 hover:text-white"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Slanted Cards Track */}
              <div className="grid w-full max-w-5xl grid-cols-1 gap-5 px-2 py-4 sm:grid-cols-2 lg:flex lg:items-center lg:justify-center lg:gap-5">
                {visibleMissions.map((m, idx) => {
                  const isSelected = idx === safeIdx;
                  return (
                    <motion.button
                      key={m.id}
                      onMouseEnter={() => {
                        if (idx !== safeIdx) {
                          sfx.hover();
                          setSelectedIdx(idx);
                        }
                      }}
                      onClick={() => openMission(m)}
                      animate={{
                        scale: isSelected ? 1.07 : 0.94,
                        y: isSelected ? -10 : 4,
                      }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className={cn(
                        "group relative flex h-[310px] w-full flex-col text-left focus:outline-none lg:h-[340px] lg:w-[225px] lg:shrink-0",
                        isSelected ? "z-20" : "z-10 opacity-75 hover:opacity-95"
                      )}
                    >
                      {/* Top-Left Skewed Mission Number Tab (01, 02, 03, 04) */}
                      <div
                        style={
                          isSelected
                            ? { backgroundColor: m.accentHex }
                            : undefined
                        }
                        className={cn(
                          "absolute -left-1 -top-3.5 z-30 -skew-x-12 border px-3 py-1 font-mono text-sm font-black tabular-nums shadow-lg transition-colors",
                          isSelected
                            ? "border-white text-zinc-950"
                            : "border-white/25 bg-[#0A0D1A] text-zinc-200"
                        )}
                      >
                        <span className="inline-block skew-x-12">{m.num}</span>
                      </div>

                      {/* Slanted Parallelogram Mission Poster Card */}
                      <div
                        style={{
                          boxShadow: isSelected
                            ? `0 0 38px -6px ${m.accentHex}85, 0 22px 44px -14px rgba(0,0,0,0.9)`
                            : "0 14px 30px -12px rgba(0,0,0,0.8)",
                          borderColor: isSelected
                            ? m.accentHex
                            : "rgba(255,255,255,0.16)",
                        }}
                        className={cn(
                          "relative flex h-full w-full -skew-x-[8deg] flex-col justify-between overflow-hidden rounded-sm border-2 bg-gradient-to-b p-4 transition-colors",
                          m.cardBg
                        )}
                      >
                        {/* Background Visual Artwork (Project Screenshot or Procedural Cosmic Planet) */}
                        {m.previewImg ? (
                          <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-35 transition-opacity group-hover:opacity-45">
                            <Image
                              src={m.previewImg}
                              alt={m.company}
                              fill
                              sizes="240px"
                              className="scale-110 skew-x-[8deg] object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-[#080B18]/75 via-[#080B18]/35 to-[#060812]/95" />
                          </div>
                        ) : (
                          /* Procedural Cosmic Planet Art inside Internship Poster Card */
                          <div className="pointer-events-none absolute inset-0 overflow-hidden">
                            <div
                              style={{
                                background: `radial-gradient(circle at 65% 38%, ${m.accentHex}55 0%, ${m.secondaryHex}25 45%, transparent 72%)`,
                              }}
                              className="absolute inset-0"
                            />
                            <svg
                              viewBox="0 0 200 240"
                              className="absolute inset-0 h-full w-full skew-x-[8deg] opacity-75"
                            >
                              <circle
                                cx="110"
                                cy="110"
                                r="56"
                                fill="none"
                                stroke={m.accentHex}
                                strokeWidth="1"
                                strokeDasharray="4 6"
                                opacity="0.5"
                              />
                              <ellipse
                                cx="110"
                                cy="110"
                                rx="84"
                                ry="20"
                                fill="none"
                                stroke={m.accentHex}
                                strokeWidth="2.5"
                                transform="rotate(-24 110 110)"
                                opacity="0.65"
                              />
                              <circle
                                cx="110"
                                cy="110"
                                r="38"
                                fill={m.accentHex}
                                opacity="0.28"
                              />
                              <circle
                                cx="110"
                                cy="110"
                                r="24"
                                fill={m.secondaryHex}
                                opacity="0.45"
                              />
                              <circle cx="42" cy="54" r="2" fill="#FFFFFF" opacity="0.8" />
                              <circle cx="164" cy="172" r="2.2" fill="#FFFFFF" opacity="0.6" />
                              <circle cx="156" cy="52" r="1.5" fill={m.accentHex} />
                            </svg>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#060812]/95 via-transparent to-[#060812]/60" />
                          </div>
                        )}

                        {/* Animated Scanline on Selected Card */}
                        {isSelected && (
                          <motion.div
                            animate={{ y: ["-100%", "420%"] }}
                            transition={{
                              duration: 2.6,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            style={{
                              background: `linear-gradient(180deg, transparent, ${m.accentHex}30, transparent)`,
                            }}
                            className="pointer-events-none absolute inset-x-0 top-0 h-16"
                          />
                        )}

                        {/* Un-skewed Inner Card Typography */}
                        <div className="relative z-10 flex h-full skew-x-[8deg] flex-col justify-between px-1 py-2">
                          {/* Top Role & Code Name */}
                          <div className="pt-3">
                            <span
                              style={{ color: m.accentHex }}
                              className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
                            >
                              {m.categoryLabel[locale]}
                            </span>
                            <h3 className="mt-1 text-base font-black leading-tight text-white">
                              {m.codeName}
                            </h3>
                            <p className="mt-1 text-xs font-semibold text-zinc-200">
                              {m.role[locale]}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                              {m.company}
                            </p>
                          </div>

                          {/* Bottom Status + 3 Stars (Matches Reference Card Footer!) */}
                          <div className="border-t border-white/15 pt-3 text-center">
                            <p className="font-mono text-[10px] tabular-nums text-zinc-400">
                              {m.duration[locale]}
                            </p>
                            <p
                              style={{
                                color: isSelected ? m.accentHex : "#E4E4E7",
                              }}
                              className="mt-1 font-mono text-xs font-black tracking-[0.2em]"
                            >
                              {m.status}
                            </p>
                            <div className="mt-1.5 flex items-center justify-center gap-1">
                              {[0, 1, 2].map((s) => (
                                <Star
                                  key={s}
                                  size={13}
                                  style={
                                    isSelected
                                      ? { color: m.accentHex, fill: m.accentHex }
                                      : undefined
                                  }
                                  className={
                                    isSelected
                                      ? ""
                                      : "fill-zinc-400/60 text-zinc-400/60"
                                  }
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Right Arrow */}
              <button
                onClick={() => stepHighlight(1)}
                aria-label="Next Mission Card"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0E1326]/90 text-zinc-200 transition-colors hover:border-cyan-400 hover:bg-cyan-400/20 hover:text-white"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Bottom Console Action Strip (Matches Screenshot: Previous/Next + Accept!) */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <span className="font-bold text-white">{highlighted.codeName}</span>
                <span>·</span>
                <span className="truncate">{highlighted.company}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-xs text-zinc-400 sm:inline">
                  ← / → Previous / Next
                </span>
                <button
                  onClick={() => openMission(highlighted)}
                  style={{ backgroundColor: highlighted.accentHex }}
                  className="inline-flex -skew-x-12 items-center border border-white px-5 py-2 font-mono text-xs font-black uppercase tracking-wider text-zinc-950 transition-opacity hover:opacity-90"
                >
                  <span className="inline-flex skew-x-12 items-center gap-2">
                    <span>
                      {locale === "id" ? "Buka Detail Misi" : "Accept · View Brief"}
                    </span>
                    <ArrowRight size={14} />
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ================================================================
             STAGE 2: FULL MISSION CONTROL DOSSIER + HOLOGRAPHIC PLANET
             (Shown ONLY after selecting a Mission Card!)
             ================================================================ */
          <motion.div
            key={`detail-${activeDetail.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="space-y-5"
          >
            {/* Top Header: Back to Mission Select + Mission Control Telemetry */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-400/25 bg-[#0C1020]/90 px-5 py-3.5 backdrop-blur-xl">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={closeMission}
                  className="inline-flex h-9 -skew-x-12 items-center border border-white/30 bg-white/[0.06] px-4 font-mono text-xs font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
                >
                  <span className="inline-flex skew-x-12 items-center gap-1.5">
                    <ArrowLeft size={14} />
                    <span>
                      {locale === "id"
                        ? "Kembali ke Pilihan Misi"
                        : "Back to Mission Select"}
                    </span>
                  </span>
                </button>

                <div className="hidden items-center gap-2 sm:flex">
                  <Radio size={15} className="text-cyan-300" />
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
                    MISSION CONTROL
                  </span>
                  <span className="text-zinc-600">·</span>
                  <span className="font-mono text-xs text-zinc-300">
                    {activeDetail.codeName}
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                <CheckCircle2 size={12} />
                {activeDetail.status}
              </span>
            </div>

            {/* 2-Column Dossier + Sticky Holographic Planet Stage */}
            <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
              {/* LEFT / MAIN: Detailed Mission Dossier */}
              <div className="relative overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#0C1020]/92 p-6 backdrop-blur-xl sm:p-7 xl:col-span-8">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />

                {/* Header Info */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{
                          borderColor: `${activeDetail.accentHex}60`,
                          color: activeDetail.accentHex,
                        }}
                        className="rounded border bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.2em]"
                      >
                        {activeDetail.missionNo}
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-300">
                        {activeDetail.codeName}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {activeDetail.role[locale]}
                    </h2>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-300">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                        <Building2 size={14} className="text-cyan-400" />
                        {activeDetail.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-zinc-400">
                        <MapPin size={13} className="text-violet-400" />
                        {activeDetail.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-zinc-400">
                        <Calendar size={13} className="text-pink-400" />
                        {activeDetail.duration[locale]}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {activeDetail.liveUrl && (
                      <a
                        href={activeDetail.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 font-mono text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-200"
                      >
                        <ExternalLink size={13} />
                        <span>Visit Live</span>
                      </a>
                    )}
                    {activeDetail.repoUrl && (
                      <a
                        href={activeDetail.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.06] px-3.5 py-2 font-mono text-xs font-bold text-zinc-100 transition-colors hover:border-white hover:bg-white/15"
                      >
                        <Github size={13} />
                        <span>Repo</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Live Browser Preview Frame (Shown for Project Missions 03 & 04) */}
                {activeDetail.previewImg && (
                  <div className="mt-5 overflow-hidden rounded-xl border border-white/15 bg-zinc-950">
                    <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                      </div>
                      <span className="font-mono text-[10px] text-zinc-400">
                        {activeDetail.liveUrl
                          ?.replace("https://", "")
                          .replace(/\/$/, "")}
                      </span>
                      <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                        LIVE PREVIEW
                      </span>
                    </div>
                    <div className="relative aspect-[16/8.2] w-full bg-zinc-900">
                      <Image
                        src={activeDetail.previewImg}
                        alt={`${activeDetail.company} preview`}
                        fill
                        sizes="(max-width: 1280px) 100vw, 720px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                )}

                {/* Holographic Divider */}
                <div className="my-5 h-[1px] w-full bg-gradient-to-r from-cyan-400/45 via-violet-400/30 to-transparent" />

                {/* Mission Objective */}
                <div>
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                    <Crosshair size={13} />
                    <span>Mission Objective</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    {activeDetail.objective[locale]}
                  </p>
                </div>

                <div className="my-5 h-[1px] w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent" />

                {/* Responsibilities */}
                <div>
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-violet-300">
                    Responsibilities
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {activeDetail.responsibilities[locale].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="my-5 h-[1px] w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent" />

                {/* Achievements + Technology Used */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                      <Trophy size={13} />
                      <span>Achievements</span>
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {activeDetail.achievements[locale].map((ach, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                        >
                          <CheckCircle2
                            size={13}
                            className="mt-0.5 shrink-0 text-emerald-400"
                          />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-sky-300">
                      <Cpu size={13} />
                      <span>Technology Used</span>
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {activeDetail.techUsed.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="my-5 h-[1px] w-full bg-gradient-to-r from-pink-400/40 via-violet-400/30 to-transparent" />

                {/* Mission Rewards Loot Chips */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-pink-300">
                      <Sparkles size={13} />
                      <span>Mission Rewards</span>
                    </h3>
                    <span className="font-mono text-[10px] tabular-nums text-zinc-500">
                      {activeDetail.rewards.length} UNLOCKED
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeDetail.rewards.map((reward) => (
                      <span
                        key={reward}
                        className="rounded-lg border border-cyan-400/25 bg-cyan-500/[0.08] px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-100 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/20"
                      >
                        + {reward}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Previous / Next Mission Controls */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <button
                    onClick={() => stepDetailMission(-1)}
                    className="group inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs font-semibold text-zinc-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/15 hover:text-white"
                  >
                    <ArrowLeft
                      size={14}
                      className="transition-transform group-hover:-translate-x-1"
                    />
                    <span>Previous Mission</span>
                  </button>

                  <button
                    onClick={closeMission}
                    className="font-mono text-xs text-zinc-400 transition-colors hover:text-white"
                  >
                    {locale === "id" ? "Semua Misi" : "All Missions"}
                  </button>

                  <button
                    onClick={() => stepDetailMission(1)}
                    className="group inline-flex items-center gap-2 rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-4 py-2 font-mono text-xs font-bold text-cyan-100 transition-colors hover:bg-cyan-400 hover:text-zinc-950"
                  >
                    <span>Next Mission</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </div>

              {/* RIGHT SIDE: Sticky Holographic Planet Stage */}
              <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0A0D1C]/85 p-6 backdrop-blur-xl xl:sticky xl:top-2 xl:col-span-4">
                <motion.div
                  animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.35, 0.6, 0.35] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    background: `radial-gradient(circle, ${activeDetail.accentHex}45 0%, ${activeDetail.secondaryHex}20 45%, transparent 72%)`,
                  }}
                  className="pointer-events-none absolute h-64 w-64 rounded-full blur-2xl"
                />

                <div className="relative z-10 mb-3 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                    HOLO-SCAN
                  </span>
                  <span className="tabular-nums text-cyan-300">
                    {activeDetail.orbitTelemetry.sector}
                  </span>
                </div>

                <div className="relative flex h-64 w-64 items-center justify-center">
                  <svg viewBox="0 0 280 280" className="h-full w-full overflow-visible">
                    <defs>
                      <radialGradient id="holoDetailCore" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
                        <stop offset="35%" stopColor={activeDetail.accentHex} stopOpacity="0.85" />
                        <stop offset="75%" stopColor={activeDetail.secondaryHex} stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#090B1A" stopOpacity="0.95" />
                      </radialGradient>
                      <linearGradient id="holoDetailRing" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={activeDetail.accentHex} stopOpacity="0.1" />
                        <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.95" />
                        <stop offset="100%" stopColor={activeDetail.secondaryHex} stopOpacity="0.15" />
                      </linearGradient>
                    </defs>

                    <motion.g
                      animate={{ rotate: 360 }}
                      style={{ transformOrigin: "140px 140px" }}
                      transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                    >
                      <circle
                        cx="140"
                        cy="140"
                        r="122"
                        fill="none"
                        stroke="rgba(56,189,248,0.28)"
                        strokeWidth="1"
                        strokeDasharray="6 8"
                      />
                      <circle cx="140" cy="18" r="5" fill="#E0F2FE" />
                      <circle cx="140" cy="18" r="10" fill="none" stroke={activeDetail.accentHex} strokeWidth="1" />
                    </motion.g>

                    <motion.g
                      animate={{ rotate: -360 }}
                      style={{ transformOrigin: "140px 140px" }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    >
                      <circle
                        cx="140"
                        cy="140"
                        r="98"
                        fill="none"
                        stroke="rgba(167,139,250,0.3)"
                        strokeWidth="1"
                        strokeDasharray="3 7"
                      />
                      <circle cx="238" cy="140" r="4" fill="#F472B6" />
                    </motion.g>

                    <ellipse
                      cx="140"
                      cy="140"
                      rx="116"
                      ry="28"
                      fill="none"
                      stroke="url(#holoDetailRing)"
                      strokeWidth="5"
                      transform="rotate(-22 140 140)"
                      opacity="0.65"
                    />
                    <circle cx="140" cy="140" r="62" fill="url(#holoDetailCore)" />
                    <ellipse cx="140" cy="120" rx="54" ry="12" fill="none" stroke="rgba(224,242,254,0.3)" strokeWidth="1" />
                    <ellipse cx="140" cy="140" rx="62" ry="15" fill="none" stroke="rgba(224,242,254,0.4)" strokeWidth="1" />
                    <ellipse cx="140" cy="160" rx="54" ry="12" fill="none" stroke="rgba(224,242,254,0.28)" strokeWidth="1" />
                    <ellipse cx="140" cy="140" rx="26" ry="62" fill="none" stroke="rgba(224,242,254,0.24)" strokeWidth="1" />
                    <path
                      d="M 32 183 A 116 28 -22 0 0 248 97"
                      fill="none"
                      stroke="url(#holoDetailRing)"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="relative z-10 mt-4 w-full border-t border-white/10 pt-3 text-center">
                  <p className="font-mono text-xs font-bold tracking-[0.2em] text-white">
                    {activeDetail.codeName.toUpperCase()}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-widest text-cyan-300/80">
                    {activeDetail.orbitTelemetry.type}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
