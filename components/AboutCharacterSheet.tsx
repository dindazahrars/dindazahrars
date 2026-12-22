"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Code2,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Rocket,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  personalInfo,
  educationList,
  skillCategories,
} from "@/data/portfolio";
import { useApp } from "./LanguageContext";
import { sfx } from "@/lib/sfx";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type SideTab = "role" | "education" | "skills" | "bio";
type GeneralSubTab = "general" | "attributes" | "summary";

export default function AboutCharacterSheet() {
  const { locale, openCvModal } = useApp();
  const [showAnime, setShowAnime] = useState(false);
  const [sideTab, setSideTab] = useState<SideTab>("role");
  const [subTab, setSubTab] = useState<GeneralSubTab>("general");

  const sideTabs: { id: SideTab; label: { id: string; en: string } }[] = [
    { id: "role", label: { id: "Role", en: "Role" } },
    { id: "education", label: { id: "Edukasi", en: "Edu" } },
    { id: "skills", label: { id: "Skill", en: "Skills" } },
    { id: "bio", label: { id: "Profil", en: "Bio" } },
  ];

  const subTabs: { id: GeneralSubTab; label: { id: string; en: string } }[] = [
    { id: "general", label: { id: "Umum", en: "General" } },
    { id: "attributes", label: { id: "Atribut", en: "Attributes" } },
    { id: "summary", label: { id: "Ringkasan", en: "Overview" } },
  ];

  const coreBars = [
    {
      code: "PM",
      label: {
        id: "Analisis & Manajemen Proyek",
        en: "Project Management & Analysis",
      },
      meta: "PRD · TRD · ERD · UML · Scrum",
      score: "80 / 100",
      percent: 80,
      barGradient: "from-sky-400 via-cyan-300 to-teal-200",
      Icon: ClipboardList,
    },
    {
      code: "QA",
      label: { id: "Quality Assurance", en: "Quality Assurance" },
      meta: "Manual · Postman · Playwright · UAT/SIT",
      score: "70 / 100",
      percent: 70,
      barGradient: "from-amber-400 via-yellow-300 to-amber-200",
      Icon: ShieldCheck,
    },
    {
      code: "DEV",
      label: { id: "Website Development", en: "Web Engineering" },
      meta: "Next.js · React · TS · Laravel · SQL",
      score: "65 / 100",
      percent: 65,
      barGradient: "from-emerald-400 via-teal-300 to-cyan-200",
      Icon: Code2,
    },
  ];

  const leftAttrs =
    locale === "id"
      ? [
          { label: "Nama", badge: "ID", value: "Dinda Zahra R. S." },
          { label: "Kampus", badge: "S1", value: "UPI (RPL)" },
          { label: "IPK", badge: "M", value: "3.82 / 4.00" },
          { label: "Angkatan", value: "2023 – Sekarang" },
          { label: "Asal SMK", value: "SMKN 46 Jakarta" },
          { label: "Domisili", value: "Bandung & Jakarta" },
        ]
      : [
          { label: "Name", badge: "ID", value: "Dinda Zahra R. S." },
          { label: "University", badge: "BSc", value: "UPI (SE)" },
          { label: "GPA", badge: "M", value: "3.82 / 4.00" },
          { label: "Cohort", value: "2023 – Present" },
          { label: "Vocational", value: "SMKN 46 Jakarta" },
          { label: "Location", value: "Bandung & Jakarta" },
        ];

  const rightAttrs =
    locale === "id"
      ? [
          { label: "Magang PM", value: "PT Indi Technology" },
          { label: "Magang Dev", value: "PT Data Kusuma" },
          { label: "Proyek Live", value: "Pijar Berdaya, Asvada" },
          { label: "Organisasi", value: "HIMARPL · RPL SC" },
          { label: "Sertifikat", value: "16 Kepanitiaan" },
          { label: "Status", value: "Open to Work" },
        ]
      : [
          { label: "PM Intern", value: "PT Indi Technology" },
          { label: "Dev Intern", value: "PT Data Kusuma" },
          { label: "Live Apps", value: "Pijar Berdaya, Asvada" },
          { label: "Orgs", value: "HIMARPL · RPL SC" },
          { label: "Certificates", value: "16 Committees" },
          { label: "Status", value: "Open to Work" },
        ];

  const traits =
    locale === "id"
      ? [
          "Berpikir Analitis",
          "Komunikasi Stakeholder",
          "Perhatian pada Detail",
          "Kolaborasi Lintas Tim",
          "Dokumentasi Terstruktur",
          "Agile & Adaptif",
        ]
      : [
          "Analytical Thinking",
          "Stakeholder Communication",
          "Attention to Detail",
          "Cross-Functional Teamwork",
          "Structured Documentation",
          "Agile & Adaptable",
        ];

  return (
    <div className="pb-8">
      {/* Main RPG Profile Sheet Container */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* ==============================================================
            LEFT COLUMN: Character Portrait Card + Core Numeric Profile
            ============================================================== */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101322]/90 p-5 backdrop-blur-xl lg:col-span-4">
          <div>
            {/* Geometric RPG Double-Border Portrait Frame */}
            <div className="relative mx-auto w-full max-w-[270px]">
              {/* Outer Corner Accent Frame */}
              <div className="pointer-events-none absolute -inset-1.5 border border-violet-400/35" />
              <span className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-violet-300" />
              <span className="pointer-events-none absolute -right-2 -top-2 h-4 w-4 border-r-2 border-t-2 border-violet-300" />
              <span className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b-2 border-l-2 border-violet-300" />
              <span className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-violet-300" />

              <div className="relative aspect-[4/4.3] w-full overflow-hidden border border-white/15 bg-gradient-to-b from-[#1A1C33] to-[#0B0C16]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={showAnime ? "anime" : "real"}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={showAnime ? personalInfo.avatar : personalInfo.photo}
                      alt={personalInfo.name}
                      fill
                      sizes="270px"
                      className={
                        showAnime
                          ? "object-contain object-bottom pt-3"
                          : "object-cover object-top"
                      }
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Real / Anime Toggle Button */}
                <button
                  onClick={() => {
                    sfx.hover();
                    setShowAnime((v) => !v);
                  }}
                  className="absolute bottom-2.5 right-2.5 border border-white/30 bg-[#0B0C16]/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-100 backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
                >
                  {showAnime ? "Real Photo" : "Anime Avatar"}
                </button>
              </div>
            </div>

            {/* Class Emblem + Nameplate Strip (Matches RPG Reference!) */}
            <div className="mt-5 flex items-center overflow-hidden border border-white/15 bg-[#171B2E]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-violet-500 text-zinc-950">
                <User size={18} strokeWidth={2.2} />
              </div>
              <div className="min-w-0 flex-1 px-3 py-1.5">
                <p className="truncate text-sm font-bold tracking-tight text-white">
                  {personalInfo.name}
                </p>
              </div>
            </div>

            {/* Key Stats Rows (Rating / Level / ID style) */}
            <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  {locale === "id" ? "IPK Rating" : "GPA Rating"}
                </span>
                <span className="font-mono text-2xl font-bold tabular-nums text-amber-300">
                  3.82
                  <span className="ml-1 text-xs font-medium text-zinc-500">
                    / 4.00
                  </span>
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  {locale === "id" ? "Program Studi" : "Major"}
                </span>
                <span className="font-mono text-sm font-semibold text-zinc-100">
                  S1 RPL · UPI
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  {locale === "id" ? "Periode Studi" : "Cohort"}
                </span>
                <span className="font-mono text-sm font-semibold tabular-nums text-zinc-100">
                  2023 – {locale === "id" ? "Sekarang" : "Present"}
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  {locale === "id" ? "Keahlian Utama" : "Primary Roles"}
                </span>
                <span className="font-mono text-xs font-semibold text-violet-300">
                  PM · QA · Web Dev
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Quick Action Icon Strip (Like RPG Bottom Icons) */}
          <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
            <button
              onClick={openCvModal}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <FileText size={14} strokeWidth={2} />
              <span>{locale === "id" ? "Lihat CV" : "View CV"}</span>
            </button>

            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
            >
              <Linkedin size={15} strokeWidth={1.75} />
            </a>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
            >
              <Github size={15} strokeWidth={1.75} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
            >
              <Mail size={15} strokeWidth={1.75} />
            </a>
          </div>
        </div>

        {/* ==============================================================
            RIGHT COLUMN: Top Resource Bar + Tabbed RPG Status Panel + Vertical Right Tabs
            ============================================================== */}
        <div className="flex flex-col lg:col-span-8">
          {/* Top Resource / Milestone Strip (Matches Top Bar of RPG Profile UI) */}
          <div className="mb-3 flex flex-wrap items-center justify-end gap-4 px-1 font-mono text-xs tabular-nums text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase size={14} strokeWidth={1.75} className="text-violet-300" />
              <span>
                2 {locale === "id" ? "Magang" : "Internships"}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Rocket size={14} strokeWidth={1.75} className="text-sky-300" />
              <span>
                2 {locale === "id" ? "Proyek Live" : "Live Apps"}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award size={14} strokeWidth={1.75} className="text-amber-300" />
              <span>
                16 {locale === "id" ? "Sertifikat" : "Certificates"}
              </span>
            </span>
          </div>

          {/* Main Panel + Right-Edge Vertical Tabs */}
          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101322]/92 backdrop-blur-xl sm:flex-row">
            {/* Inner Content Area */}
            <div className="flex min-w-0 flex-1 flex-col">
              {/* Top Horizontal Sub-Tabs (Shown on Role view, matching General / Advanced / Points) */}
              {sideTab === "role" && (
                <div className="grid grid-cols-3 border-b border-white/10 bg-[#0B0E1A]/80">
                  {subTabs.map((t) => {
                    const active = t.id === subTab;
                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          sfx.hover();
                          setSubTab(t.id);
                        }}
                        className={cn(
                          "relative py-3 text-xs font-semibold transition-colors sm:text-sm",
                          active
                            ? "bg-[#161B30] text-white"
                            : "text-zinc-400 hover:text-zinc-200"
                        )}
                      >
                        {t.label[locale]}
                        {active && (
                          <span className="absolute inset-x-0 bottom-0 h-[2px] bg-violet-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Tab Body */}
              <div className="flex-1 p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  {/* -------- SIDE TAB 1: ROLE (General / Attributes / Summary) -------- */}
                  {sideTab === "role" && subTab === "general" && (
                    <motion.div
                      key="role-general"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="space-y-6"
                    >
                      {/* 3 Core Discipline Meters (HP / EXP / VIT Style!) */}
                      <div className="space-y-4">
                        {coreBars.map((bar) => (
                          <div key={bar.code}>
                            <div className="mb-1.5 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <bar.Icon
                                  size={15}
                                  strokeWidth={1.75}
                                  className="text-zinc-400"
                                />
                                <span className="font-mono text-xs font-bold text-white">
                                  {bar.code}
                                </span>
                                <span className="text-xs text-zinc-400">
                                  {bar.label[locale]}
                                </span>
                              </div>
                              <span className="font-mono text-xs tabular-nums text-zinc-300">
                                {bar.score}
                              </span>
                            </div>

                            <div className="mb-1 flex items-center justify-between text-[11px] text-zinc-500">
                              <span className="truncate font-mono">{bar.meta}</span>
                            </div>

                            {/* Sleek Thin Game Stat Progress Track */}
                            <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${bar.percent}%` }}
                                transition={{ duration: 0.7, ease: EASE }}
                                className={`h-full rounded-full bg-gradient-to-r ${bar.barGradient}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* 2-Column Character Attribute Matrix (Identical rhythm to P.ATK / M.ATK table) */}
                      <div className="grid grid-cols-1 gap-x-8 gap-y-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
                        <div className="space-y-2.5">
                          {leftAttrs.map((row) => (
                            <div
                              key={row.label}
                              className="flex items-center justify-between gap-2 border-b border-white/[0.05] pb-1.5 text-xs"
                            >
                              <span className="flex items-center gap-2 text-zinc-400">
                                <span>{row.label}</span>
                                {row.badge && (
                                  <span className="font-mono text-[10px] font-bold text-emerald-400">
                                    {row.badge}
                                  </span>
                                )}
                              </span>
                              <span className="font-mono font-semibold tabular-nums text-zinc-100">
                                {row.value}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-2.5">
                          {rightAttrs.map((row) => (
                            <div
                              key={row.label}
                              className="flex items-center justify-between gap-2 border-b border-white/[0.05] pb-1.5 text-xs"
                            >
                              <span className="text-zinc-400">{row.label}</span>
                              <span className="truncate font-mono font-semibold tabular-nums text-zinc-100">
                                {row.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {sideTab === "role" && subTab === "attributes" && (
                    <motion.div
                      key="role-attrs"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="space-y-5"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                        {locale === "id"
                          ? "Karakteristik & Gaya Kerja"
                          : "Core Traits & Work Style"}
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {traits.map((t, i) => (
                          <div
                            key={t}
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                          >
                            <span className="text-sm font-medium text-zinc-100">
                              {t}
                            </span>
                            <span className="font-mono text-xs font-bold tabular-nums text-violet-300">
                              0{i + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {sideTab === "role" && subTab === "summary" && (
                    <motion.div
                      key="role-summary"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="space-y-4"
                    >
                      <h3 className="text-lg font-bold text-white">
                        {locale === "id"
                          ? "Ringkasan Profil"
                          : "Executive Summary"}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-300">
                        {personalInfo.bioFull[locale]}
                      </p>
                      <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                        {coreBars.map((b) => (
                          <div
                            key={b.code}
                            className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                          >
                            <p className="font-mono text-xs font-bold text-violet-300">
                              {b.code}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-white">
                              {b.label[locale]}
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-zinc-400">
                              {b.meta}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* -------- SIDE TAB 2: EDUCATION -------- */}
                  {sideTab === "education" && (
                    <motion.div
                      key="side-edu"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="space-y-5"
                    >
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <GraduationCap
                            size={18}
                            strokeWidth={1.75}
                            className="text-violet-300"
                          />
                          <h3 className="text-base font-bold text-white">
                            {locale === "id"
                              ? "Riwayat Pendidikan"
                              : "Education History"}
                          </h3>
                        </div>
                        <span className="font-mono text-xs font-bold tabular-nums text-amber-300">
                          IPK 3.82 / 4.00
                        </span>
                      </div>

                      <div className="space-y-5">
                        {educationList.map((edu, idx) => (
                          <div
                            key={edu.id}
                            className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4 className="text-base font-bold text-white">
                                {edu.institution}
                              </h4>
                              <span className="font-mono text-xs tabular-nums text-zinc-400">
                                {edu.period[locale]}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs font-semibold text-violet-300">
                              {edu.degree[locale]}
                              {edu.gpa ? ` · ${edu.gpa}` : ""}
                            </p>
                            <ul className="mt-3 space-y-1.5">
                              {edu.highlights[locale].map((h, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                                >
                                  <CheckCircle2
                                    size={14}
                                    className={cn(
                                      "mt-0.5 shrink-0",
                                      idx === 0
                                        ? "text-violet-400"
                                        : "text-sky-400"
                                    )}
                                  />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* -------- SIDE TAB 3: SKILLS OVERVIEW -------- */}
                  {sideTab === "skills" && (
                    <motion.div
                      key="side-skills"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                    >
                      {skillCategories.map((cat) => (
                        <div
                          key={cat.id}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <h4 className="text-sm font-bold text-white">
                            {cat.title[locale]}
                          </h4>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {cat.groups
                              .flatMap((g) => g.items)
                              .slice(0, 8)
                              .map((sk) => (
                                <span
                                  key={sk}
                                  className="rounded border border-white/10 bg-[#0D0F1C] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                                >
                                  {sk}
                                </span>
                              ))}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {/* -------- SIDE TAB 4: FULL BIO -------- */}
                  {sideTab === "bio" && (
                    <motion.div
                      key="side-bio"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="space-y-4"
                    >
                      <h3 className="text-lg font-bold text-white">
                        {personalInfo.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-200">
                        {personalInfo.bioFull[locale]}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {traits.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* VERTICAL RIGHT-EDGE RPG TABS (Mirrors Role / Feature / Title / Growth!) */}
            <div className="flex shrink-0 flex-row border-t border-white/10 bg-[#0B0E1A]/90 sm:w-24 sm:flex-col sm:border-l sm:border-t-0">
              {sideTabs.map((tab) => {
                const active = sideTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      sfx.hover();
                      setSideTab(tab.id);
                    }}
                    className={cn(
                      "relative flex flex-1 items-center justify-center border-r border-white/[0.06] px-2 py-3.5 text-xs font-semibold transition-colors last:border-r-0 sm:flex-none sm:border-b sm:border-r-0 sm:py-5",
                      active
                        ? "bg-gradient-to-r from-violet-500/35 to-sky-400/25 text-white"
                        : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
                    )}
                  >
                    {active && (
                      <span className="absolute inset-x-0 top-0 h-[2px] bg-sky-300 sm:inset-x-auto sm:inset-y-0 sm:left-0 sm:h-auto sm:w-[3px]" />
                    )}
                    <span>{tab.label[locale]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
