"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Download, ExternalLink, FileText, GraduationCap, Briefcase } from "lucide-react";
import { toast } from "sonner";
import { personalInfo } from "@/data/portfolio";
import { useApp } from "./LanguageContext";

export default function CVModal() {
  const { cvOpen, closeCvModal, locale } = useApp();

  useEffect(() => {
    if (!cvOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCvModal();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [cvOpen, closeCvModal]);

  const handleDownload = () => {
    toast.success(
      locale === "id"
        ? "Mengunduh CV Dinda Zahra Rama Sabila..."
        : "Downloading Dinda Zahra Rama Sabila's CV..."
    );
  };

  return (
    <AnimatePresence>
      {cvOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={closeCvModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0F0F14] shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/30">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Curriculum Vitae — {personalInfo.name}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {personalInfo.major[locale]} · {personalInfo.gpa}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
                >
                  <ExternalLink size={14} />
                  <span>{locale === "id" ? "Buka Tab Baru" : "Open Tab"}</span>
                </a>
                <a
                  href={personalInfo.cvPath}
                  download="CV_Dinda_Zahra_Rama_Sabila.pdf"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-violet-200"
                >
                  <Download size={14} />
                  <span>{locale === "id" ? "Unduh PDF" : "Download PDF"}</span>
                </a>
                <button
                  onClick={closeCvModal}
                  aria-label="Close modal"
                  className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Quick Summary Strip */}
            <div className="grid grid-cols-1 gap-3 border-b border-white/10 bg-white/[0.02] px-6 py-3 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                <Briefcase size={15} className="shrink-0 text-violet-400" />
                <span>
                  Project Manager Intern @ PT Indi Technology · Software Dev Intern @ PT Data Kusuma Sinergi
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                <GraduationCap size={15} className="shrink-0 text-pink-400" />
                <span>
                  UPI S1 Rekayasa Perangkat Lunak (IPK 3.82/4.00) · SMKN 46 Jakarta
                </span>
              </div>
            </div>

            {/* Embedded PDF Preview */}
            <div className="relative flex-1 bg-zinc-950">
              <iframe
                src={`${personalInfo.cvPath}#toolbar=1&navpanes=0`}
                title="Curriculum Vitae Dinda Zahra Rama Sabila"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
