import type { LocalizedText } from "./portfolio";

export type SectorId =
  | "about"
  | "experience"
  | "skills"
  | "campus"
  | "contact";

export interface GalaxySector {
  id: SectorId;
  num: string;
  label: string;
  labelId: string;
  planetName: string;
  orbitTag: LocalizedText;
  tagline: LocalizedText;
  rotation: number;
  offsetX: number;
  accentHex: string;
  secondaryHex: string;
  glowClass: string;
  badgeText: LocalizedText;
}

export const GALAXY_SECTORS: GalaxySector[] = [
  {
    id: "about",
    num: "01",
    label: "ABOUT",
    labelId: "TENTANG",
    planetName: "ASTRAEA-I",
    orbitTag: { id: "PROFIL & PENDIDIKAN", en: "PROFILE & EDUCATION" },
    tagline: {
      id: "Mahasiswa S1 RPL UPI (IPK 3.82) — PM, QA & Web Engineer.",
      en: "Final-year UPI Software Engineering (GPA 3.82) — PM, QA & Web Dev.",
    },
    rotation: -8,
    offsetX: -12,
    accentHex: "#A78BFA",
    secondaryHex: "#F472B6",
    glowClass: "from-violet-600/30 via-fuchsia-500/15 to-transparent",
    badgeText: { id: "IPK 3.82 / 4.00 · UPI", en: "GPA 3.82 / 4.00 · UPI" },
  },
  {
    id: "experience",
    num: "02",
    label: "EXPERIENCE",
    labelId: "PENGALAMAN",
    planetName: "KRONOS-II",
    orbitTag: { id: "PENGALAMAN & PROYEK", en: "EXPERIENCE & PROJECTS" },
    tagline: {
      id: "Magang di PT Indi Technology & PT Data Kusuma, serta proyek live Pijar Berdaya & Asvada.",
      en: "Internships at PT Indi Technology & PT Data Kusuma, plus live apps Pijar Berdaya & Asvada.",
    },
    rotation: -4,
    offsetX: -26,
    accentHex: "#38BDF8",
    secondaryHex: "#818CF8",
    glowClass: "from-indigo-600/30 via-sky-500/15 to-transparent",
    badgeText: { id: "2 MAGANG · 2 PROYEK LIVE", en: "2 INTERNSHIPS · 2 LIVE APPS" },
  },
  {
    id: "skills",
    num: "03",
    label: "SKILLS",
    labelId: "KEAHLIAN",
    planetName: "NEBULA-III",
    orbitTag: { id: "MATRIKS KOMPETENSI", en: "CAPABILITIES MATRIX" },
    tagline: {
      id: "PRD/TRD, ERD/UML, Playwright, Postman, Next.js, Laravel & PostgreSQL.",
      en: "PRD/TRD, ERD/UML, Playwright, Postman, Next.js, Laravel & PostgreSQL.",
    },
    rotation: 0,
    offsetX: -32,
    accentHex: "#E879F9",
    secondaryHex: "#38BDF8",
    glowClass: "from-fuchsia-500/25 via-cyan-500/15 to-transparent",
    badgeText: { id: "4 PILAR KEAHLIAN", en: "4 CORE DISCIPLINES" },
  },
  {
    id: "campus",
    num: "04",
    label: "CAMPUS",
    labelId: "ORGANISASI",
    planetName: "LUMINA-IV",
    orbitTag: { id: "ORGANISASI & SERTIFIKAT", en: "ORGS & CERTIFICATES" },
    tagline: {
      id: "HIMARPL UPI Cibiru, RPL Student Club & 16 Sertifikat Kepanitiaan.",
      en: "HIMARPL UPI Cibiru, RPL Student Club & 16 Committee Certificates.",
    },
    rotation: 4,
    offsetX: -20,
    accentHex: "#FBBF24",
    secondaryHex: "#F472B6",
    glowClass: "from-amber-500/25 via-pink-500/15 to-transparent",
    badgeText: { id: "2 ORGANISASI · 16 SERTIFIKAT", en: "2 ORGS · 16 CERTIFICATES" },
  },
  {
    id: "contact",
    num: "05",
    label: "CONTACT",
    labelId: "KONTAK",
    planetName: "BEACON-V",
    orbitTag: { id: "TERMINAL KOMUNIKASI", en: "COMMS TERMINAL" },
    tagline: {
      id: "Kirim pesan langsung via Email, WhatsApp, LinkedIn, atau GitHub.",
      en: "Transmit directly via Email, WhatsApp, LinkedIn, or GitHub.",
    },
    rotation: 8,
    offsetX: -4,
    accentHex: "#F472B6",
    secondaryHex: "#A78BFA",
    glowClass: "from-pink-500/25 via-violet-600/20 to-transparent",
    badgeText: { id: "TERBUKA UNTUK PELUANG", en: "OPEN FOR OPPORTUNITIES" },
  },
];
