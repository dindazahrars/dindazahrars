"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Library,
  Maximize2,
  Shield,
  Star,
  Users,
  X,
} from "lucide-react";
import {
  organizationsList,
  committeeExperiences,
  type CommitteeItem,
} from "@/data/portfolio";
import { useApp } from "./LanguageContext";
import { sfx } from "@/lib/sfx";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface BookVolume {
  id: "2025" | "2024" | "2023" | "all";
  volNum: string;
  title: string;
  subtitle: { id: string; en: string };
  yearLabel: string;
  spineGradient: string;
  coverBorder: string;
  accentHex: string;
  items: CommitteeItem[];
}

const BOOK_VOLUMES: BookVolume[] = [
  {
    id: "2025",
    volNum: "VOL. I",
    title: "CHRONICLE 2025",
    subtitle: {
      id: "Kepanitiaan & Kepemimpinan 2025",
      en: "2025 Leadership & Committees",
    },
    yearLabel: "2025",
    spineGradient: "from-[#352354] via-[#24183D] to-[#130D24]",
    coverBorder: "border-violet-300/45",
    accentHex: "#C084FC",
    items: committeeExperiences.filter((c) => c.year === "2025"),
  },
  {
    id: "2024",
    volNum: "VOL. II",
    title: "CHRONICLE 2024",
    subtitle: {
      id: "Publikasi, Pameran & Acara 2024",
      en: "2024 Events, Media & Exhibition",
    },
    yearLabel: "2024",
    spineGradient: "from-[#1A3352] via-[#13253D] to-[#0B1526]",
    coverBorder: "border-sky-300/45",
    accentHex: "#38BDF8",
    items: committeeExperiences.filter((c) => c.year === "2024"),
  },
  {
    id: "2023",
    volNum: "VOL. III",
    title: "GENESIS 2023",
    subtitle: {
      id: "Awal Perjalanan Kampus 2023",
      en: "2023 Campus Journey Beginnings",
    },
    yearLabel: "2023",
    spineGradient: "from-[#4A2C2A] via-[#341E22] to-[#1B1015]",
    coverBorder: "border-amber-300/50",
    accentHex: "#FBBF24",
    items: committeeExperiences.filter((c) => c.year === "2023"),
  },
  {
    id: "all",
    volNum: "COLLECTOR",
    title: "COMPLETE ARCHIVE",
    subtitle: {
      id: "Seluruh 16 Sertifikat (2023–2025)",
      en: "Complete 16 Certificates (2023–2025)",
    },
    yearLabel: "ALL",
    spineGradient: "from-[#22202E] via-[#171622] to-[#0D0C14]",
    coverBorder: "border-amber-200/55",
    accentHex: "#F472B6",
    items: committeeExperiences,
  },
];

function getRoleTier(role: string) {
  const lower = role.toLowerCase();
  if (lower.includes("ketua")) {
    return {
      stars: 3,
      badge: "COMMANDER",
      cls: "text-amber-300 border-amber-400/50 bg-amber-500/20",
    };
  }
  if (lower.includes("sekretaris")) {
    return {
      stars: 2,
      badge: "OFFICER",
      cls: "text-pink-300 border-pink-400/50 bg-pink-500/20",
    };
  }
  return {
    stars: 1,
    badge: "CREW",
    cls: "text-cyan-300 border-cyan-400/50 bg-cyan-500/15",
  };
}

export default function CampusGameVault() {
  const { locale } = useApp();
  const [subMode, setSubMode] = useState<"shelf" | "orgs">("shelf");
  const [hoveredBookIdx, setHoveredBookIdx] = useState(0);
  const [openBook, setOpenBook] = useState<BookVolume | null>(null);
  const [pageIdx, setPageIdx] = useState(0);
  const [flipDir, setFlipDir] = useState<1 | -1>(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const pages = openBook?.items ?? [];
  const safePageIdx = Math.min(pageIdx, Math.max(0, pages.length - 1));
  const currentCert: CommitteeItem | null = pages[safePageIdx] ?? null;

  const openVolume = (book: BookVolume) => {
    sfx.confirm();
    sfx.pageFlip();
    setOpenBook(book);
    setPageIdx(0);
    setFlipDir(1);
  };

  const closeVolume = () => {
    sfx.back();
    setLightboxOpen(false);
    setOpenBook(null);
  };

  const turnPage = (delta: 1 | -1) => {
    if (!openBook || pages.length <= 1) return;
    const next = safePageIdx + delta;
    if (next < 0 || next >= pages.length) return;
    setFlipDir(delta);
    setPageIdx(next);
    sfx.pageFlip();
  };

  const jumpToPage = (idx: number) => {
    if (idx === safePageIdx) return;
    setFlipDir(idx > safePageIdx ? 1 : -1);
    setPageIdx(idx);
    sfx.pageFlip();
  };

  const handleBookDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55) {
      turnPage(1);
    } else if (info.offset.x > 55) {
      turnPage(-1);
    }
  };

  // Capture keyboard inside Open Book & Lightbox so arrows flip pages and ESC closes book/lightbox first
  useEffect(() => {
    if (subMode !== "shelf" || !openBook) return;
    const onKey = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === "Escape") {
          e.stopPropagation();
          e.preventDefault();
          sfx.back();
          setLightboxOpen(false);
        } else if (e.key === "ArrowRight") {
          e.stopPropagation();
          e.preventDefault();
          if (safePageIdx < pages.length - 1) {
            setFlipDir(1);
            setPageIdx(safePageIdx + 1);
            sfx.pageFlip();
          }
        } else if (e.key === "ArrowLeft") {
          e.stopPropagation();
          e.preventDefault();
          if (safePageIdx > 0) {
            setFlipDir(-1);
            setPageIdx(safePageIdx - 1);
            sfx.pageFlip();
          }
        }
        return;
      }

      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        sfx.back();
        setOpenBook(null);
      } else if (e.key === "ArrowRight") {
        e.stopPropagation();
        e.preventDefault();
        if (safePageIdx < pages.length - 1) {
          setFlipDir(1);
          setPageIdx(safePageIdx + 1);
          sfx.pageFlip();
        }
      } else if (e.key === "ArrowLeft") {
        e.stopPropagation();
        e.preventDefault();
        if (safePageIdx > 0) {
          setFlipDir(-1);
          setPageIdx(safePageIdx - 1);
          sfx.pageFlip();
        }
      }
    };
    window.addEventListener("keydown", onKey, { capture: true });
    return () => window.removeEventListener("keydown", onKey, { capture: true });
  }, [subMode, openBook, lightboxOpen, safePageIdx, pages.length]);

  const hoveredBook = BOOK_VOLUMES[hoveredBookIdx] ?? BOOK_VOLUMES[0];

  return (
    <div className="space-y-6 pb-8">
      {/* TOP MODE SWITCHER (Quiet neutral tab + clean active white plate) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              sfx.confirm();
              setSubMode("shelf");
            }}
            className={cn(
              "inline-flex h-9 -skew-x-12 items-center border px-4 text-xs font-bold italic tabular-nums transition-colors",
              subMode === "shelf"
                ? "border-white bg-white text-zinc-950"
                : "border-white/15 bg-[#12121D] text-zinc-300 hover:border-white/40 hover:text-white"
            )}
          >
            <span className="inline-flex skew-x-12 items-center gap-2">
              <Library size={15} strokeWidth={1.75} />
              <span>
                {locale === "id"
                  ? `Rak Sertifikat (${committeeExperiences.length})`
                  : `Certificate Shelf (${committeeExperiences.length})`}
              </span>
            </span>
          </button>

          <button
            onClick={() => {
              sfx.confirm();
              setOpenBook(null);
              setSubMode("orgs");
            }}
            className={cn(
              "inline-flex h-9 -skew-x-12 items-center border px-4 text-xs font-bold italic tabular-nums transition-colors",
              subMode === "orgs"
                ? "border-white bg-white text-zinc-950"
                : "border-white/15 bg-[#12121D] text-zinc-300 hover:border-white/40 hover:text-white"
            )}
          >
            <span className="inline-flex skew-x-12 items-center gap-2">
              <Users size={15} strokeWidth={1.75} />
              <span>
                {locale === "id"
                  ? `Organisasi Aktif (${organizationsList.length})`
                  : `Active Orgs (${organizationsList.length})`}
              </span>
            </span>
          </button>
        </div>

        {subMode === "shelf" && openBook && (
          <button
            onClick={closeVolume}
            className="inline-flex h-9 -skew-x-12 items-center border border-white/25 bg-[#12121D] px-4 text-xs font-bold italic text-zinc-100 transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>
                {locale === "id" ? "Tutup ke rak buku" : "Return to shelf"}
              </span>
            </span>
          </button>
        )}
      </div>

      {/* ================================================================
          MODE 1: COSMIC BOOKSHELF <-> 3D PAGE-FLIPPING CERTIFICATE ALBUM
          ================================================================ */}
      {subMode === "shelf" ? (
        <AnimatePresence mode="wait">
          {!openBook ? (
            /* ---------- BOOKSHELF RACK VIEW ---------- */
            <motion.div
              key="bookshelf-view"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              {/* Library Header */}
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-widest text-zinc-400">
                    STARLIGHT ARCHIVE LIBRARY
                  </span>
                  <h2 className="mt-1 text-2xl font-black italic text-white sm:text-3xl">
                    {locale === "id"
                      ? "Pilih Buku di Rak untuk Membuka Sertifikat"
                      : "Pick a Book from the Shelf to Flip Certificates"}
                  </h2>
                </div>
                <p className="font-mono text-xs text-zinc-400">
                  {locale === "id"
                    ? "Klik buku → Geser halaman kiri/kanan"
                    : "Click any book → Flip page by page"}
                </p>
              </div>

              {/* THE 3D COSMIC BOOKSHELF */}
              <div className="relative mx-auto max-w-4xl pt-4">
                {/* Books Standing Upright on the Shelf */}
                <div className="relative z-10 grid grid-cols-2 items-end justify-items-center gap-5 px-2 sm:grid-cols-4 sm:gap-6 sm:px-6">
                  {BOOK_VOLUMES.map((book, idx) => {
                    const isHovered = idx === hoveredBookIdx;
                    return (
                      <motion.button
                        key={book.id}
                        onMouseEnter={() => {
                          if (hoveredBookIdx !== idx) sfx.hover();
                          setHoveredBookIdx(idx);
                        }}
                        onFocus={() => setHoveredBookIdx(idx)}
                        onClick={() => openVolume(book)}
                        whileHover={{ y: -22, rotate: -3, scale: 1.04 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 320, damping: 22 }}
                        className="group relative flex w-full max-w-[175px] flex-col items-center focus:outline-none"
                      >
                        {/* Magical Glow Halo behind hovered book */}
                        <div
                          style={{
                            background: `radial-gradient(circle, ${book.accentHex}55, transparent 70%)`,
                          }}
                          className={`pointer-events-none absolute -inset-4 -z-10 rounded-full blur-xl transition-opacity duration-300 ${
                            isHovered ? "opacity-100" : "opacity-0"
                          }`}
                        />

                        {/* 3D Hardcover Book Structure */}
                        <div className="relative flex h-[235px] w-full sm:h-[260px]">
                          {/* Book Spine Left Edge */}
                          <div
                            className={`w-4 shrink-0 rounded-l-md border-y-2 border-l-2 bg-gradient-to-b ${book.spineGradient} ${book.coverBorder} brightness-75`}
                          />

                          {/* Front Hardcover Face (Rich Archival Leather/Cloth Material) */}
                          <div
                            className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-r-xl border bg-gradient-to-br p-4 text-left shadow-[10px_14px_28px_rgba(0,0,0,0.7)] ${book.spineGradient} ${book.coverBorder}`}
                          >
                            {/* Gold Foil Decorative Frame Inside Cover */}
                            <div className="pointer-events-none absolute inset-2.5 rounded-md border border-white/15" />

                            {/* Top Vol Badge */}
                            <div className="relative z-10 flex items-center justify-between">
                              <span className="font-mono text-[10px] font-semibold tracking-widest text-zinc-300">
                                {book.volNum}
                              </span>
                              <span
                                style={{ backgroundColor: book.accentHex }}
                                className="h-1.5 w-1.5 rounded-full"
                              />
                            </div>

                            {/* Center Title Emblem */}
                            <div className="relative z-10 my-auto">
                              <p className="font-mono text-2xl font-black tracking-tight text-white drop-shadow sm:text-3xl">
                                {book.yearLabel}
                              </p>
                              <p className="mt-1 text-xs font-black italic uppercase leading-tight text-white/95">
                                {book.title}
                              </p>
                            </div>

                            {/* Bottom Page Count & Open Cue */}
                            <div className="relative z-10 flex items-center justify-between border-t border-white/25 pt-2">
                              <span className="font-mono text-[10px] font-bold text-white/90">
                                {book.items.length}{" "}
                                {locale === "id" ? "HAL" : "PGS"}
                              </span>
                              <span className="inline-flex items-center gap-1 font-mono text-[9px] font-black uppercase text-amber-200 transition group-hover:translate-x-0.5">
                                <BookOpen size={11} />
                                {locale === "id" ? "BUKA" : "OPEN"}
                              </span>
                            </div>
                          </div>

                          {/* Realistic Cream Paper Pages Block on Right Edge */}
                          <div className="my-1.5 w-1.5 shrink-0 rounded-r-sm bg-[repeating-linear-gradient(90deg,#f5f0e6_0px,#f5f0e6_1px,#c8bea8_1px,#c8bea8_2px)] opacity-90" />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Realistic Dark Slate/Walnut Bookshelf Plank (No neon glare) */}
                <div className="relative -mt-1.5 h-4 w-full rounded-lg border-t border-white/20 bg-gradient-to-b from-[#232132] via-[#151420] to-[#0B0A12] shadow-[0_18px_36px_rgba(0,0,0,0.85)]" />
                <div className="mx-6 h-3 rounded-b-xl bg-black/60 blur-md" />
              </div>

              {/* Live Hovered Book Preview Strip */}
              <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#0B0B14]/90 p-5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      style={{ color: hoveredBook.accentHex }}
                      className="font-mono text-xs font-semibold"
                    >
                      {hoveredBook.volNum} · {hoveredBook.title}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-zinc-400">
                      {hoveredBook.items.length}{" "}
                      {locale === "id" ? "sertifikat" : "certificates"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-300">
                    {hoveredBook.subtitle[locale]} —{" "}
                    <span className="text-zinc-400">
                      {hoveredBook.items
                        .slice(0, 3)
                        .map((i) => i.title)
                        .join(", ")}
                      {hoveredBook.items.length > 3 ? ", ..." : ""}
                    </span>
                  </p>
                </div>

                <button
                  onClick={() => openVolume(hoveredBook)}
                  className="inline-flex shrink-0 -skew-x-12 items-center border border-white bg-white px-5 py-2.5 text-xs font-extrabold italic text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  <span className="inline-flex skew-x-12 items-center gap-2">
                    <BookOpen size={15} strokeWidth={1.75} />
                    <span>
                      {locale === "id" ? "Buka buku ini" : "Open this book"}
                    </span>
                  </span>
                </button>
              </div>
            </motion.div>
          ) : (
            /* ---------- OPEN 3D PAGE-FLIPPING CERTIFICATE ALBUM ---------- */
            <motion.div
              key={`open-book-${openBook.id}`}
              initial={{ opacity: 0, scale: 0.9, rotateX: 12 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4, ease: EASE }}
              style={{ perspective: 1600 }}
              className="relative"
            >
              {/* Hardcover Book Outer Frame */}
              <div
                className={`relative rounded-[1.8rem] border-2 bg-gradient-to-br p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.85)] sm:p-4 ${openBook.spineGradient} ${openBook.coverBorder}`}
              >
                {/* Stacked Paper Edges Accent */}
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#121122] shadow-inner">
                  {/* Center Book Spine Shadow Crease (Visible on lg+) */}
                  <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-10 -translate-x-1/2 bg-gradient-to-r from-black/55 via-black/25 to-black/55 lg:block" />
                  <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-[1px] -translate-x-1/2 bg-white/15 lg:block" />

                  {/* Draggable / Swipeable Two-Page Spread */}
                  <AnimatePresence mode="wait" custom={flipDir}>
                    {currentCert && (
                      <motion.div
                        key={currentCert.id}
                        custom={flipDir}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.18}
                        onDragEnd={handleBookDragEnd}
                        initial={{
                          opacity: 0,
                          rotateY: flipDir > 0 ? 55 : -55,
                          scale: 0.96,
                        }}
                        animate={{
                          opacity: 1,
                          rotateY: 0,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          rotateY: flipDir > 0 ? -55 : 55,
                          scale: 0.96,
                        }}
                        transition={{ duration: 0.42, ease: EASE }}
                        style={{ transformStyle: "preserve-3d" }}
                        className="grid cursor-grab grid-cols-1 active:cursor-grabbing lg:grid-cols-2"
                      >
                        {/* LEFT PAGE: Archival Certificate Dossier */}
                        <div className="relative flex flex-col justify-between border-b border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(167,139,250,0.09),transparent_60%)] p-6 sm:p-8 lg:border-b-0 lg:pr-10">
                          <div>
                            {/* Top Page Header */}
                            <div className="flex items-center justify-between border-b border-white/10 pb-3">
                              <span
                                style={{ color: openBook.accentHex }}
                                className="font-mono text-[11px] font-black uppercase tracking-[0.2em]"
                              >
                                {openBook.volNum} · {openBook.title}
                              </span>
                              <span className="font-mono text-xs font-bold text-zinc-400">
                                PAGE {String(safePageIdx + 1).padStart(2, "0")} /{" "}
                                {String(pages.length).padStart(2, "0")}
                              </span>
                            </div>

                            {/* Role Rank Badge + Date */}
                            <div className="mt-5 flex flex-wrap items-center gap-2.5">
                              {(() => {
                                const tier = getRoleTier(currentCert.role);
                                return (
                                  <span
                                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-black tracking-wider ${tier.cls}`}
                                  >
                                    <span className="flex items-center gap-0.5">
                                      {Array.from({ length: tier.stars }).map(
                                        (_, s) => (
                                          <Star
                                            key={s}
                                            size={10}
                                            className="fill-current"
                                          />
                                        )
                                      )}
                                    </span>
                                    <span>{tier.badge}</span>
                                  </span>
                                );
                              })()}
                              <span className="font-mono text-xs font-semibold text-zinc-300">
                                {currentCert.date}
                              </span>
                            </div>

                            {/* Certificate Title & Role */}
                            <h3 className="mt-4 font-serif text-3xl italic leading-tight text-white sm:text-4xl">
                              {currentCert.title}
                            </h3>
                            <p
                              style={{ color: openBook.accentHex }}
                              className="mt-1.5 text-sm font-bold"
                            >
                              {currentCert.role}
                            </p>
                            <p className="text-xs font-medium text-zinc-400">
                              {currentCert.organization}
                            </p>

                            {/* Description */}
                            <p className="mt-5 text-sm leading-relaxed text-zinc-200">
                              {currentCert.description[locale]}
                            </p>

                            {/* Skill Tags (Clean neutral hairline chips, no decorative symbol) */}
                            <div className="mt-5 flex flex-wrap gap-2">
                              {currentCert.skills.map((sk) => (
                                <span
                                  key={sk}
                                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Left Page Bottom Actions */}
                          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  sfx.confirm();
                                  setLightboxOpen(true);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 font-mono text-xs font-bold text-white transition hover:bg-white hover:text-zinc-950"
                              >
                                <Maximize2 size={13} />
                                <span>
                                  {locale === "id" ? "Perbesar" : "Zoom"}
                                </span>
                              </button>
                              <a
                                href={currentCert.certificate}
                                download
                                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-300 px-3.5 py-2 font-mono text-xs font-black text-zinc-950 transition hover:bg-amber-200"
                              >
                                <Download size={13} />
                                <span>Download</span>
                              </a>
                            </div>

                            <span className="font-mono text-[10px] italic text-zinc-500">
                              {locale === "id"
                                ? "← Geser halaman →"
                                : "← Swipe or use arrows →"}
                            </span>
                          </div>
                        </div>

                        {/* RIGHT PAGE: Mounted High-Res Certificate Print */}
                        <div className="relative flex flex-col items-center justify-center bg-[radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.08),transparent_60%)] p-6 sm:p-8 lg:pl-10">
                          <div
                            onClick={() => {
                              sfx.confirm();
                              setLightboxOpen(true);
                            }}
                            className="group relative w-full cursor-pointer"
                          >
                            {/* Archival Corner Mounts */}
                            <span className="pointer-events-none absolute -left-1.5 -top-1.5 z-10 h-5 w-5 border-l-2 border-t-2 border-amber-300/80" />
                            <span className="pointer-events-none absolute -right-1.5 -top-1.5 z-10 h-5 w-5 border-r-2 border-t-2 border-amber-300/80" />
                            <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-10 h-5 w-5 border-b-2 border-l-2 border-amber-300/80" />
                            <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 z-10 h-5 w-5 border-b-2 border-r-2 border-amber-300/80" />

                            <div className="holo-sheen relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-2xl">
                              <Image
                                src={currentCert.certificate}
                                alt={`Sertifikat ${currentCert.title}`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 520px"
                                className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[1px] transition group-hover:opacity-100">
                                <span className="inline-flex -skew-x-12 items-center gap-2 border-2 border-white bg-zinc-950/90 px-4 py-2 font-mono text-xs font-black text-white">
                                  <span className="inline-flex skew-x-12 items-center gap-2">
                                    <Maximize2
                                      size={14}
                                      className="text-amber-300"
                                    />
                                    {locale === "id"
                                      ? "LIHAT PENUH"
                                      : "FULL VIEW"}
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Page Turn Buttons Underneath Print */}
                          <div className="mt-6 flex w-full items-center justify-between gap-3">
                            <button
                              onClick={() => turnPage(-1)}
                              disabled={safePageIdx === 0}
                              className="inline-flex -skew-x-12 items-center gap-1.5 border-2 border-white/30 bg-white/[0.06] px-4 py-2 font-mono text-xs font-black uppercase text-white transition hover:border-white hover:bg-white hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <span className="inline-flex skew-x-12 items-center gap-1.5">
                                <ChevronLeft size={15} />
                                <span>{locale === "id" ? "SEBELUM" : "PREV"}</span>
                              </span>
                            </button>

                            {/* Page Number Jump Dots */}
                            <div className="flex flex-wrap items-center justify-center gap-1.5">
                              {pages.map((p, idx) => (
                                <button
                                  key={p.id}
                                  onClick={() => jumpToPage(idx)}
                                  className={cn(
                                    "flex h-7 w-7 items-center justify-center rounded-md font-mono text-[11px] font-black transition",
                                    idx === safePageIdx
                                      ? "bg-white text-zinc-950 shadow-[0_0_14px_rgba(255,255,255,0.65)]"
                                      : "border border-white/15 bg-white/[0.04] text-zinc-400 hover:border-white/50 hover:text-white"
                                  )}
                                >
                                  {idx + 1}
                                </button>
                              ))}
                            </div>

                            <button
                              onClick={() => turnPage(1)}
                              disabled={safePageIdx === pages.length - 1}
                              className="inline-flex -skew-x-12 items-center border border-white bg-white px-4 py-2 font-mono text-xs font-bold uppercase text-zinc-950 transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <span className="inline-flex skew-x-12 items-center gap-1.5">
                                <span>{locale === "id" ? "Lanjut" : "Next"}</span>
                                <ChevronRight size={15} />
                              </span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        /* ================================================================
           MODE 2: ACTIVE ORGANIZATIONS (JRPG GUILD DOSSIERS)
           ================================================================ */
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {organizationsList.map((org, idx) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 -skew-x-12 items-center justify-center border-2 border-amber-300/70 bg-amber-500/20 text-amber-200 shadow-[3px_3px_0px_rgba(251,191,36,0.6)]">
                  <Shield size={20} className="skew-x-12" />
                </div>
                <span className="-skew-x-12 border border-amber-300/40 bg-amber-400/15 px-3 py-1 font-mono text-xs font-black text-amber-200">
                  <span className="inline-block skew-x-12">
                    GUILD · {org.period}
                  </span>
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-black italic text-white">
                {org.name}
              </h3>
              <p className="mt-1 text-sm font-bold text-amber-300">
                {org.role[locale]}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                {org.highlights[locale].map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-1 shrink-0 text-amber-400"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {org.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-amber-400/25 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* FULLSCREEN CERTIFICATE LIGHTBOX */}
      <AnimatePresence>
        {lightboxOpen && currentCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-2 border-amber-300/50 bg-[#101018] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-black italic text-white sm:text-base">
                    {currentCert.title} — {currentCert.role}
                  </p>
                  <p className="font-mono text-xs text-amber-300">
                    {currentCert.organization} · {currentCert.date} (
                    {safePageIdx + 1}/{pages.length})
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={currentCert.certificate}
                    download
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-300 px-3 py-1.5 font-mono text-xs font-black text-zinc-950"
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>
                  <button
                    onClick={() => setLightboxOpen(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-zinc-200 hover:bg-white/10"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
              <div className="relative h-[68vh] w-full bg-zinc-950">
                <Image
                  src={currentCert.certificate}
                  alt={currentCert.title}
                  fill
                  className="object-contain p-4"
                />
                {safePageIdx > 0 && (
                  <button
                    onClick={() => turnPage(-1)}
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white hover:bg-amber-300 hover:text-zinc-950"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}
                {safePageIdx < pages.length - 1 && (
                  <button
                    onClick={() => turnPage(1)}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white hover:bg-amber-300 hover:text-zinc-950"
                  >
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
