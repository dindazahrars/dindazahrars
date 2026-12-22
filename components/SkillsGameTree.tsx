"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpenCheck,
  Bug,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileSpreadsheet,
  Figma,
  GitBranch,
  Globe,
  Layers,
  LayoutTemplate,
  Network,
  Palette,
  Play,
  RefreshCw,
  Send,
  ShieldCheck,
  Terminal,
  UserCheck,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "./LanguageContext";
import { sfx } from "@/lib/sfx";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type BranchId = "pm" | "qa" | "web" | "tools";

interface SkillNode {
  id: string;
  branch: BranchId;
  code: string;
  name: { id: string; en: string };
  type: "ACTIVE" | "PASSIVE";
  tier: "CORE" | "SPECIALIST" | "FOUNDATION";
  icon: LucideIcon;
  description: { id: string; en: string };
  perks: string[];
  provenIn: string[];
}

interface SkillBranch {
  id: BranchId;
  num: string;
  label: { id: string; en: string };
  accentHex: string;
  icon: LucideIcon;
  summary: { id: string; en: string };
}

const BRANCHES: SkillBranch[] = [
  {
    id: "pm",
    num: "01",
    label: { id: "PM & Analisis", en: "PM & Analysis" },
    accentHex: "#A78BFA",
    icon: ClipboardList,
    summary: {
      id: "Perumusan kebutuhan bisnis, pemodelan sistem, dan dokumentasi rilis.",
      en: "Business requirements, system modeling, and release documentation.",
    },
  },
  {
    id: "qa",
    num: "02",
    label: { id: "Quality Assurance", en: "Quality Assurance" },
    accentHex: "#34D399",
    icon: ShieldCheck,
    summary: {
      id: "Pengujian manual, API, otomatisasi Playwright, hingga UAT & SIT.",
      en: "Manual, API, Playwright automation, UAT, SIT, and regression verification.",
    },
  },
  {
    id: "web",
    num: "03",
    label: { id: "Web Development", en: "Web Development" },
    accentHex: "#38BDF8",
    icon: Code2,
    summary: {
      id: "Pengembangan antarmuka modern Next.js, Laravel, dan integrasi REST API.",
      en: "Modern frontend & backend engineering with Next.js, Laravel, and REST APIs.",
    },
  },
  {
    id: "tools",
    num: "04",
    label: { id: "Tools & Database", en: "Tools & Database" },
    accentHex: "#FBBF24",
    icon: Wrench,
    summary: {
      id: "Basis data relasional, alat kolaborasi desain, testing, dan deployment.",
      en: "Relational databases, design tools, version control, and workspace suite.",
    },
  },
];

const SKILL_NODES: SkillNode[] = [
  // ---------- BRANCH 01: PM & ANALYSIS ----------
  {
    id: "req-analysis",
    branch: "pm",
    code: "PM-01",
    name: { id: "Analisis Kebutuhan", en: "Requirement Analysis" },
    type: "ACTIVE",
    tier: "CORE",
    icon: ClipboardList,
    description: {
      id: "Menggali dan menyelaraskan kebutuhan pengguna serta tujuan bisnis bersama stakeholder sebelum tahap pengembangan dimulai.",
      en: "Eliciting and aligning user needs and business objectives directly with stakeholders prior to engineering.",
    },
    perks: ["Analisis Kebutuhan", "Pengumpulan Kebutuhan Pengguna", "Stakeholder Alignment"],
    provenIn: ["PT Indi Technology Internasional", "Asvada"],
  },
  {
    id: "prd-trd",
    branch: "pm",
    code: "PM-02",
    name: { id: "PRD & TRD", en: "PRD & TRD Authoring" },
    type: "ACTIVE",
    tier: "CORE",
    icon: BookOpenCheck,
    description: {
      id: "Menyusun Product Requirement Document (PRD) dan Technical Requirement Document (TRD) yang jelas sebagai acuan utama tim developer.",
      en: "Authoring structured Product and Technical Requirement Documents to serve as the engineering blueprint.",
    },
    perks: ["Product Requirement Doc", "Technical Requirement Doc", "Agile Scrum Backlog"],
    provenIn: ["PT Indi Technology Internasional", "Asvada"],
  },
  {
    id: "sys-modeling",
    branch: "pm",
    code: "PM-03",
    name: { id: "Pemodelan Sistem", en: "System Modeling" },
    type: "ACTIVE",
    tier: "CORE",
    icon: Workflow,
    description: {
      id: "Merancang arsitektur alur data dan interaksi sistem melalui ERD, UML, Activity Diagram, dan User Flow.",
      en: "Designing clear data and interaction blueprints via ERD, UML, Activity Diagrams, and User Flows.",
    },
    perks: ["ERD", "UML", "Activity Diagram", "User Flow"],
    provenIn: ["PT Indi Technology Internasional", "S1 RPL UPI"],
  },
  {
    id: "biz-process",
    branch: "pm",
    code: "PM-04",
    name: { id: "Analisis Proses Bisnis", en: "Business Process Analysis" },
    type: "PASSIVE",
    tier: "SPECIALIST",
    icon: Network,
    description: {
      id: "Memetakan alur kerja operasional perusahaan untuk mengidentifikasi hambatan dan peluang otomatisasi aplikasi.",
      en: "Mapping operational workflows to identify bottlenecks and define high-impact software solutions.",
    },
    perks: ["Business Process Mapping", "Workflow Optimization", "Gap Analysis"],
    provenIn: ["PT Indi Technology Internasional"],
  },
  {
    id: "wireframing",
    branch: "pm",
    code: "PM-05",
    name: { id: "Perancangan Wireframe", en: "Wireframing & Flows" },
    type: "ACTIVE",
    tier: "SPECIALIST",
    icon: LayoutTemplate,
    description: {
      id: "Membuat wireframe antarmuka dan alur layar terstruktur agar stakeholder dan developer memiliki ekspektasi visual yang sama.",
      en: "Crafting clear interface wireframes and user journeys to align stakeholder expectations with dev teams.",
    },
    perks: ["Low-Fi Wireframes", "User Flow Screens", "Figma Prototyping"],
    provenIn: ["PT Indi Technology Internasional", "Asvada"],
  },
  {
    id: "release-docs",
    branch: "pm",
    code: "PM-06",
    name: { id: "Dokumentasi Rilis", en: "Release Documentation" },
    type: "PASSIVE",
    tier: "CORE",
    icon: FileSpreadsheet,
    description: {
      id: "Menyusun paket dokumentasi implementasi produksi secara menyeluruh untuk kebutuhan audit, instalasi, dan panduan pengguna.",
      en: "Compiling full enterprise rollout packages covering access reviews, deployment instructions, and user manuals.",
    },
    perks: ["UAR", "PIR", "PTF", "Installation Instruction", "Manual Book"],
    provenIn: ["PT Indi Technology Internasional"],
  },

  // ---------- BRANCH 02: QUALITY ASSURANCE ----------
  {
    id: "manual-qa",
    branch: "qa",
    code: "QA-01",
    name: { id: "Pengujian Manual", en: "Manual Testing" },
    type: "ACTIVE",
    tier: "CORE",
    icon: ShieldCheck,
    description: {
      id: "Menyusun skenario uji fungsional, positif/negatif, serta memverifikasi kesesuaian perilaku aplikasi terhadap spesifikasi PRD.",
      en: "Executing functional positive/negative test scenarios to verify application behavior against PRD specs.",
    },
    perks: ["Test Case Design", "Exploratory Testing", "UI/UX Verification"],
    provenIn: ["PT Indi Technology Internasional"],
  },
  {
    id: "api-testing",
    branch: "qa",
    code: "QA-02",
    name: { id: "Pengujian API", en: "Postman API Testing" },
    type: "ACTIVE",
    tier: "CORE",
    icon: Send,
    description: {
      id: "Menguji endpoint REST API, struktur payload JSON, status kode HTTP, dan validasi respons backend menggunakan Postman.",
      en: "Validating REST API endpoints, JSON payloads, status codes, and backend responses using Postman.",
    },
    perks: ["Postman Collections", "Response Validation", "Error Handling Checks"],
    provenIn: ["PT Indi Technology Internasional", "Pijar Berdaya Indonesia"],
  },
  {
    id: "playwright",
    branch: "qa",
    code: "QA-03",
    name: { id: "Otomatisasi Playwright", en: "Playwright Automation" },
    type: "ACTIVE",
    tier: "SPECIALIST",
    icon: Play,
    description: {
      id: "Membangun skrip pengujian otomatis end-to-end berbasis Playwright untuk mempercepat validasi alur kritis aplikasi web.",
      en: "Writing automated end-to-end browser test scripts with Playwright to verify critical user flows reliably.",
    },
    perks: ["Playwright E2E", "Automated Assertions", "Cross-Browser Checks"],
    provenIn: ["Quality Assurance Toolkit"],
  },
  {
    id: "uat",
    branch: "qa",
    code: "QA-04",
    name: { id: "User Acceptance (UAT)", en: "User Acceptance (UAT)" },
    type: "ACTIVE",
    tier: "CORE",
    icon: UserCheck,
    description: {
      id: "Menyusun skenario dan mendampingi pengujian UAT bersama stakeholder untuk memastikan sistem siap dirilis ke pengguna akhir.",
      en: "Preparing UAT scripts and facilitating sign-off sessions with stakeholders prior to production rollout.",
    },
    perks: ["UAT Script Authoring", "Stakeholder Sign-Off", "Acceptance Criteria"],
    provenIn: ["PT Indi Technology Internasional"],
  },
  {
    id: "sit",
    branch: "qa",
    code: "QA-05",
    name: { id: "System Integration (SIT)", en: "System Integration (SIT)" },
    type: "PASSIVE",
    tier: "SPECIALIST",
    icon: Layers,
    description: {
      id: "Menguji integrasi antar modul aplikasi, layanan API, dan basis data agar pertukaran data berjalan konsisten tanpa konflik.",
      en: "Validating cross-module communication, API bridges, and database consistency across integrated systems.",
    },
    perks: ["Cross-Module Checks", "Data Flow Validation", "Integration Readiness"],
    provenIn: ["PT Indi Technology Internasional"],
  },
  {
    id: "bug-regression",
    branch: "qa",
    code: "QA-06",
    name: { id: "Regression & Bug Report", en: "Regression & Bug Tracking" },
    type: "PASSIVE",
    tier: "CORE",
    icon: Bug,
    description: {
      id: "Mendokumentasikan temuan bug secara terstruktur, berkoordinasi dengan developer saat perbaikan, dan melakukan retesting/regression.",
      en: "Logging reproducible defect reports, coordinating fixes with developers, and verifying closure via retesting.",
    },
    perks: ["Regression Testing", "Bug Documentation", "Retesting Verification"],
    provenIn: ["PT Indi Technology Internasional"],
  },

  // ---------- BRANCH 03: WEB DEVELOPMENT ----------
  {
    id: "nextjs-react",
    branch: "web",
    code: "DEV-01",
    name: { id: "Next.js & React.js", en: "Next.js & React.js" },
    type: "ACTIVE",
    tier: "CORE",
    icon: Zap,
    description: {
      id: "Membangun aplikasi web modern responsif lengkap dengan Dynamic Rendering Components, fitur Autosave, dan autentikasi pengguna.",
      en: "Building modern responsive web apps featuring Dynamic Rendering Components, Autosave, and user authentication.",
    },
    perks: ["Next.js", "React.js", "Dynamic Components", "Autosave Flows"],
    provenIn: ["Pijar Berdaya Indonesia", "Asvada"],
  },
  {
    id: "ts-js",
    branch: "web",
    code: "DEV-02",
    name: { id: "TypeScript & JS", en: "TypeScript & JavaScript" },
    type: "ACTIVE",
    tier: "CORE",
    icon: FileCode2,
    description: {
      id: "Mengembangkan logika frontend yang terstruktur, aman terhadap tipe data, dan mudah dirawat untuk aplikasi produksi.",
      en: "Writing clean, type-safe frontend logic and interactive state management for production applications.",
    },
    perks: ["TypeScript", "JavaScript (ES6+)", "Type-Safe APIs"],
    provenIn: ["Pijar Berdaya Indonesia", "Portfolio Galaxy OS"],
  },
  {
    id: "laravel-php",
    branch: "web",
    code: "DEV-03",
    name: { id: "Laravel & PHP", en: "Laravel & PHP" },
    type: "ACTIVE",
    tier: "SPECIALIST",
    icon: Terminal,
    description: {
      id: "Mengembangkan fitur aplikasi web full-stack menggunakan arsitektur MVC Laravel yang terintegrasi dengan MySQL.",
      en: "Developing structured full-stack web features with Laravel MVC architecture connected to MySQL.",
    },
    perks: ["Laravel", "PHP", "MVC Architecture", "Backend Features"],
    provenIn: ["PT Data Kusuma Sinergi"],
  },
  {
    id: "tailwind-ui",
    branch: "web",
    code: "DEV-04",
    name: { id: "Tailwind & Bootstrap", en: "Tailwind CSS & Bootstrap" },
    type: "PASSIVE",
    tier: "CORE",
    icon: Palette,
    description: {
      id: "Mengonversi rancangan desain Figma menjadi antarmuka web responsif yang rapi di desktop maupun mobile.",
      en: "Translating Figma designs into crisp, responsive web interfaces across desktop and mobile viewports.",
    },
    perks: ["Tailwind CSS", "Bootstrap", "Responsive Layouts", "Figma to Code"],
    provenIn: ["Pijar Berdaya Indonesia", "Asvada", "PT Data Kusuma Sinergi"],
  },
  {
    id: "rest-api",
    branch: "web",
    code: "DEV-05",
    name: { id: "Integrasi REST API", en: "REST API Integration" },
    type: "ACTIVE",
    tier: "CORE",
    icon: Globe,
    description: {
      id: "Menghubungkan antarmuka frontend dan layanan backend untuk sinkronisasi data aplikasi secara andal.",
      en: "Connecting frontend interfaces with backend services for reliable, synchronized application data.",
    },
    perks: ["REST API", "Async Data Sync", "JSON Handling"],
    provenIn: ["Pijar Berdaya Indonesia", "PT Data Kusuma Sinergi"],
  },
  {
    id: "java-python",
    branch: "web",
    code: "DEV-06",
    name: { id: "Java & Python", en: "Java & Python" },
    type: "PASSIVE",
    tier: "FOUNDATION",
    icon: Cpu,
    description: {
      id: "Penguasaan pemrograman berorientasi objek (Java) serta pemrosesan & pembersihan dataset (Python) untuk meningkatkan kualitas data.",
      en: "Object-oriented software fundamentals in Java alongside Python scripting and dataset cleaning.",
    },
    perks: ["Java", "Python", "Dataset Cleaning", "OOP Fundamentals"],
    provenIn: ["Asvada", "S1 RPL UPI"],
  },

  // ---------- BRANCH 04: TOOLS & DATABASE ----------
  {
    id: "sql-db",
    branch: "tools",
    code: "TL-01",
    name: { id: "PostgreSQL & MySQL", en: "PostgreSQL & MySQL" },
    type: "ACTIVE",
    tier: "CORE",
    icon: Database,
    description: {
      id: "Perancangan skema relasional, relasi tabel, dan pengelolaan basis data untuk aplikasi web produksi.",
      en: "Relational schema modeling, table relationships, and database management for production web apps.",
    },
    perks: ["PostgreSQL", "MySQL", "Relational Schema", "Data Integrity"],
    provenIn: ["Asvada", "PT Data Kusuma Sinergi"],
  },
  {
    id: "supabase-vercel",
    branch: "tools",
    code: "TL-02",
    name: { id: "Supabase & Vercel", en: "Supabase & Vercel" },
    type: "ACTIVE",
    tier: "SPECIALIST",
    icon: RefreshCw,
    description: {
      id: "Implementasi Google Authentication, hosted PostgreSQL, serta deployment otomatis ke produksi melalui Vercel.",
      en: "Implementing Google Authentication, managed Postgres, and continuous production deployments on Vercel.",
    },
    perks: ["Supabase", "Google Auth", "Vercel CI/CD"],
    provenIn: ["Asvada", "Portfolio Galaxy OS"],
  },
  {
    id: "figma-canva",
    branch: "tools",
    code: "TL-03",
    name: { id: "Figma & Canva", en: "Figma & Canva" },
    type: "ACTIVE",
    tier: "CORE",
    icon: Figma,
    description: {
      id: "Perancangan wireframe produk, handoff UI desain, serta pembuatan konten visual identitas organisasi.",
      en: "Product wireframing, UI design handoffs, and cohesive visual identity design for organizations.",
    },
    perks: ["Figma", "Canva", "Wireframing", "Visual Identity"],
    provenIn: ["PT Indi Technology Internasional", "RPL Student Club"],
  },
  {
    id: "postman-tool",
    branch: "tools",
    code: "TL-04",
    name: { id: "Postman", en: "Postman" },
    type: "ACTIVE",
    tier: "CORE",
    icon: Send,
    description: {
      id: "Alat utama pengujian API, koleksi request lintas environment, dan verifikasi kontrak data antara frontend-backend.",
      en: "Primary toolkit for API endpoint verification, multi-environment collections, and contract checks.",
    },
    perks: ["API Collections", "Environment Vars", "Payload Inspection"],
    provenIn: ["PT Indi Technology Internasional"],
  },
  {
    id: "git-github",
    branch: "tools",
    code: "TL-05",
    name: { id: "Git & GitHub", en: "Git & GitHub" },
    type: "PASSIVE",
    tier: "CORE",
    icon: GitBranch,
    description: {
      id: "Kolaborasi kode tim menggunakan branching, pull request, dan pelacakan perubahan proyek.",
      en: "Team code collaboration via branching strategies, pull requests, and clean commit history.",
    },
    perks: ["Git", "GitHub", "Branching & PRs"],
    provenIn: ["Asvada", "Pijar Berdaya Indonesia"],
  },
  {
    id: "notion-workspace",
    branch: "tools",
    code: "TL-06",
    name: { id: "Notion, Office & GWS", en: "Notion, Office & GWS" },
    type: "PASSIVE",
    tier: "CORE",
    icon: FileSpreadsheet,
    description: {
      id: "Manajemen dokumentasi sistem, pelacakan tugas proyek, penyusunan proposal, LPJ, dan kolaborasi tim harian.",
      en: "Centralized project wikis, requirement documentation, proposals, accountability reports, and daily ops.",
    },
    perks: ["Notion", "Microsoft Office", "Google Workspace"],
    provenIn: ["PT Indi Technology Internasional", "HIMARPL UPI Cibiru"],
  },
];

export default function SkillsGameTree() {
  const { locale } = useApp();
  const [activeBranchId, setActiveBranchId] = useState<BranchId>("pm");
  const [selectedSkillId, setSelectedSkillId] = useState<string>("prd-trd");
  const [equippedIds, setEquippedIds] = useState<string[]>([
    "prd-trd",
    "playwright",
    "nextjs-react",
    "sql-db",
  ]);

  const activeBranch =
    BRANCHES.find((b) => b.id === activeBranchId) ?? BRANCHES[0];
  const branchSkills = SKILL_NODES.filter((s) => s.branch === activeBranchId);
  const selectedSkill =
    SKILL_NODES.find((s) => s.id === selectedSkillId) ?? branchSkills[0];
  const selectedBranch =
    BRANCHES.find((b) => b.id === selectedSkill.branch) ?? activeBranch;

  const isEquipped = equippedIds.includes(selectedSkill.id);

  const switchBranch = (id: BranchId) => {
    if (id === activeBranchId) return;
    sfx.confirm();
    setActiveBranchId(id);
    const firstInBranch = SKILL_NODES.find((s) => s.branch === id);
    if (firstInBranch) setSelectedSkillId(firstInBranch.id);
  };

  const selectSkill = (node: SkillNode) => {
    if (node.id !== selectedSkillId) sfx.hover();
    setSelectedSkillId(node.id);
    if (node.branch !== activeBranchId) setActiveBranchId(node.branch);
  };

  const toggleEquip = (id: string) => {
    sfx.confirm();
    setEquippedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const stepSkillInBranch = (delta: number) => {
    const currIdx = branchSkills.findIndex((s) => s.id === selectedSkillId);
    const base = currIdx >= 0 ? currIdx : 0;
    const next = (base + delta + branchSkills.length) % branchSkills.length;
    sfx.hover();
    setSelectedSkillId(branchSkills[next].id);
  };

  // Up/Down keyboard navigation between skills inside active branch
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const currIdx = branchSkills.findIndex((s) => s.id === selectedSkillId);
        const next = ((currIdx >= 0 ? currIdx : 0) + 1) % branchSkills.length;
        sfx.hover();
        setSelectedSkillId(branchSkills[next].id);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const currIdx = branchSkills.findIndex((s) => s.id === selectedSkillId);
        const next =
          ((currIdx >= 0 ? currIdx : 0) - 1 + branchSkills.length) %
          branchSkills.length;
        sfx.hover();
        setSelectedSkillId(branchSkills[next].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [branchSkills, selectedSkillId]);

  const SelectedIcon = selectedSkill.icon;

  return (
    <div className="space-y-5 pb-8">
      {/* ================================================================
          TOP BRANCH SELECTOR (4 Skill Trees)
          ================================================================ */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {BRANCHES.map((branch) => {
            const active = branch.id === activeBranchId;
            const BranchIcon = branch.icon;
            return (
              <button
                key={branch.id}
                onClick={() => switchBranch(branch.id)}
                style={active ? { backgroundColor: branch.accentHex } : undefined}
                className={cn(
                  "inline-flex h-9 -skew-x-12 items-center border px-4 text-xs font-bold italic transition-colors",
                  active
                    ? "border-white text-zinc-950"
                    : "border-white/15 bg-[#101220]/90 text-zinc-300 hover:border-white/40 hover:text-white"
                )}
              >
                <span className="inline-flex skew-x-12 items-center gap-2">
                  <BranchIcon size={14} strokeWidth={1.8} />
                  <span className="font-mono tabular-nums">{branch.num}</span>
                  <span>{branch.label[locale]}</span>
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs tabular-nums text-zinc-400">
          {SKILL_NODES.length}{" "}
          {locale === "id" ? "Skill Terbuka" : "Unlocked Skills"}
        </span>
      </div>

      {/* ================================================================
          MAIN SPLIT: LEFT CONSTELLATION SKILL TREE | RIGHT SKILL INSPECTOR
          ================================================================ */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* ---------- LEFT: Interactive Constellation Skill Board ---------- */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E1C]/88 p-5 backdrop-blur-xl sm:p-6 lg:col-span-7">
          {/* Subtle Branch Accent Top Hairline */}
          <div
            style={{
              background: `linear-gradient(90deg, transparent, ${activeBranch.accentHex}85, transparent)`,
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
          />

          {/* Branch Header */}
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p
                style={{ color: activeBranch.accentHex }}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.2em]"
              >
                SKILL TREE {activeBranch.num} · {activeBranch.label[locale]}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                {activeBranch.summary[locale]}
              </p>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              {locale === "id" ? "Klik / ↑ ↓ pilih skill" : "Click / ↑ ↓ select"}
            </span>
          </div>

          {/* Constellation Node Grid with Connecting Starlight Lines */}
          <div className="relative">
            {/* Subtle Connecting Constellation SVG Lines (Visible on sm+) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 260"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
            >
              <line
                x1="100"
                y1="65"
                x2="300"
                y2="65"
                stroke={activeBranch.accentHex}
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
              <line
                x1="300"
                y1="65"
                x2="500"
                y2="65"
                stroke={activeBranch.accentHex}
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
              <line
                x1="100"
                y1="65"
                x2="100"
                y2="195"
                stroke={activeBranch.accentHex}
                strokeOpacity="0.2"
                strokeWidth="1.5"
              />
              <line
                x1="300"
                y1="65"
                x2="300"
                y2="195"
                stroke={activeBranch.accentHex}
                strokeOpacity="0.2"
                strokeWidth="1.5"
              />
              <line
                x1="500"
                y1="65"
                x2="500"
                y2="195"
                stroke={activeBranch.accentHex}
                strokeOpacity="0.2"
                strokeWidth="1.5"
              />
              <line
                x1="100"
                y1="195"
                x2="300"
                y2="195"
                stroke={activeBranch.accentHex}
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
              <line
                x1="300"
                y1="195"
                x2="500"
                y2="195"
                stroke={activeBranch.accentHex}
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
            </svg>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeBranchId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE }}
                className="relative z-10 grid grid-cols-1 gap-3.5 sm:grid-cols-3"
              >
                {branchSkills.map((node) => {
                  const isSelected = node.id === selectedSkill.id;
                  const nodeEquipped = equippedIds.includes(node.id);
                  const NodeIcon = node.icon;

                  return (
                    <motion.button
                      key={node.id}
                      onMouseEnter={() => {
                        if (node.id !== selectedSkillId) selectSkill(node);
                      }}
                      onClick={() => {
                        sfx.confirm();
                        setSelectedSkillId(node.id);
                      }}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.18 }}
                      style={
                        isSelected
                          ? {
                              borderColor: activeBranch.accentHex,
                              boxShadow: `0 0 28px -10px ${activeBranch.accentHex}90`,
                            }
                          : undefined
                      }
                      className={cn(
                        "group relative flex min-h-[124px] flex-col justify-between rounded-xl border p-4 text-left transition-colors focus:outline-none",
                        isSelected
                          ? "bg-[#151932]/95"
                          : "border-white/10 bg-[#101324]/90 hover:border-white/30 hover:bg-[#14182D]"
                      )}
                    >
                      {/* Top Row: Icon Diamond + Skill Code + Equipped Marker */}
                      <div className="flex items-start justify-between gap-2">
                        <div
                          style={
                            isSelected
                              ? {
                                  backgroundColor: activeBranch.accentHex,
                                  color: "#09090B",
                                }
                              : {
                                  borderColor: `${activeBranch.accentHex}40`,
                                  color: activeBranch.accentHex,
                                }
                          }
                          className={cn(
                            "flex h-9 w-9 items-center justify-center rounded-lg border transition-colors",
                            isSelected ? "border-white" : "bg-white/[0.03]"
                          )}
                        >
                          <NodeIcon size={17} strokeWidth={1.85} />
                        </div>

                        <div className="flex flex-col items-end gap-1">
                          <span className="font-mono text-[10px] font-bold tabular-nums text-zinc-500">
                            {node.code}
                          </span>
                          {nodeEquipped && (
                            <span
                              style={{ color: activeBranch.accentHex }}
                              className="font-mono text-[9px] font-bold uppercase tracking-wider"
                            >
                              EQUIPPED
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Bottom Row: Skill Name + Active/Passive Type */}
                      <div className="mt-3">
                        <h3 className="text-sm font-bold leading-snug text-white">
                          {node.name[locale]}
                        </h3>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          {node.type} · {node.tier}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ==============================================================
              BOTTOM 4-SLOT ACTIVE SKILL LOADOUT HOTBAR (Interactive!)
              ============================================================== */}
          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                {locale === "id"
                  ? "Active Skill Loadout (Klik untuk inspeksi)"
                  : "Active Skill Loadout (Click slot to inspect)"}
              </span>
              <span className="font-mono text-[10px] tabular-nums text-zinc-500">
                {equippedIds.length} / 4 SLOTS
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[0, 1, 2, 3].map((slotIdx) => {
                const eqId = equippedIds[slotIdx];
                const eqNode = SKILL_NODES.find((s) => s.id === eqId);
                const eqBranch = eqNode
                  ? BRANCHES.find((b) => b.id === eqNode.branch)
                  : null;
                const EqIcon = eqNode?.icon;
                const activeSlot = eqNode?.id === selectedSkill.id;

                return (
                  <button
                    key={slotIdx}
                    onClick={() => eqNode && selectSkill(eqNode)}
                    disabled={!eqNode}
                    style={
                      activeSlot && eqBranch
                        ? { borderColor: eqBranch.accentHex }
                        : undefined
                    }
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors",
                      eqNode
                        ? "border-white/15 bg-[#121629] hover:border-white/35"
                        : "cursor-default border-dashed border-white/10 bg-white/[0.02]"
                    )}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-white/10 font-mono text-[10px] font-bold tabular-nums text-zinc-300">
                      {slotIdx + 1}
                    </span>
                    {eqNode && EqIcon ? (
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-white">
                          {eqNode.name[locale]}
                        </p>
                        <p
                          style={{ color: eqBranch?.accentHex }}
                          className="truncate font-mono text-[9px] uppercase"
                        >
                          {eqNode.code}
                        </p>
                      </div>
                    ) : (
                      <span className="font-mono text-[10px] text-zinc-600">
                        EMPTY
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ---------- RIGHT: RPG Skill Inspector Dossier ---------- */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1020]/92 p-6 backdrop-blur-xl"
            >
              <div
                style={{
                  background: `linear-gradient(90deg, ${selectedBranch.accentHex}, transparent)`,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
              />

              {/* Top Skill Emblem & Type */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div
                    style={{
                      backgroundColor: `${selectedBranch.accentHex}20`,
                      borderColor: `${selectedBranch.accentHex}60`,
                      color: selectedBranch.accentHex,
                    }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
                  >
                    <SelectedIcon size={22} strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest">
                      <span style={{ color: selectedBranch.accentHex }}>
                        {selectedSkill.code}
                      </span>
                      <span className="text-zinc-600">·</span>
                      <span className="text-zinc-400">
                        {selectedSkill.type} SKILL
                      </span>
                    </div>
                    <h2 className="mt-1 text-xl font-extrabold text-white">
                      {selectedSkill.name[locale]}
                    </h2>
                  </div>
                </div>

                <span className="rounded border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-200">
                  {selectedSkill.tier}
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-zinc-200">
                {selectedSkill.description[locale]}
              </p>

              {/* Unlocked Perks / Sub-Skills */}
              <div className="mt-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  {locale === "id"
                    ? "Kompetensi Tercakup"
                    : "Included Capabilities"}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedSkill.perks.map((perk) => (
                    <span
                      key={perk}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-100"
                    >
                      + {perk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Proven In Missions */}
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  {locale === "id" ? "Diterapkan Pada" : "Proven In Missions"}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedSkill.provenIn.map((mission) => (
                    <span
                      key={mission}
                      style={{
                        borderColor: `${selectedBranch.accentHex}35`,
                        color: selectedBranch.accentHex,
                      }}
                      className="rounded-md border bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] font-semibold"
                    >
                      {mission}
                    </span>
                  ))}
                </div>
              </div>

              {/* Equip / Unequip Action + Prev/Next Skill */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  onClick={() => toggleEquip(selectedSkill.id)}
                  className={cn(
                    "inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors",
                    isEquipped
                      ? "border border-white/25 bg-white/10 text-white hover:bg-white/15"
                      : "bg-white text-zinc-950 hover:bg-zinc-200"
                  )}
                >
                  {isEquipped ? (
                    <>
                      <Check size={14} />
                      <span>
                        {locale === "id"
                          ? "Terpasang di Loadout"
                          : "Equipped in Loadout"}
                      </span>
                    </>
                  ) : (
                    <span>
                      {locale === "id"
                        ? "Pasang ke Loadout"
                        : "Equip to Loadout"}
                    </span>
                  )}
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => stepSkillInBranch(-1)}
                    aria-label="Previous Skill"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => stepSkillInBranch(1)}
                    aria-label="Next Skill"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
