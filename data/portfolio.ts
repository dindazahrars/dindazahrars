export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface WorkExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  type: LocalizedText;
  location: string;
  summary: LocalizedText;
  highlights: { id: string[]; en: string[] };
  deliverables: string[];
  accent: "violet" | "rose";
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedText;
  period: LocalizedText;
  gpa?: string;
  highlights: { id: string[]; en: string[] };
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: LocalizedText;
  role: LocalizedText;
  year: string;
  status: "LIVE";
  image: string;
  liveUrl: string;
  repoUrl?: string;
  summary: LocalizedText;
  highlights: { id: string[]; en: string[] };
  impact: { label: LocalizedText; value: string }[];
  techStack: string[];
  accent: "emerald" | "amber";
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  iconKey: "pm" | "qa" | "web" | "tools";
  groups: {
    label: LocalizedText;
    items: string[];
  }[];
}

export interface OrganizationItem {
  id: string;
  name: string;
  role: LocalizedText;
  period: string;
  highlights: { id: string[]; en: string[] };
  tags: string[];
}

export interface CommitteeItem {
  id: number;
  title: string;
  role: string;
  organization: string;
  date: string;
  year: "2025" | "2024" | "2023";
  description: LocalizedText;
  certificate: string;
  skills: string[];
}

export const personalInfo = {
  name: "Dinda Zahra Rama Sabila",
  firstName: "Dinda Zahra",
  lastName: "Rama Sabila",
  handle: "dindazahrars",
  email: "dizars1106@gmail.com",
  phone: "+62 877-8914-9297",
  phoneRaw: "6287789149297",
  location: "Bandung & Jakarta, Indonesia",
  university: "Universitas Pendidikan Indonesia",
  major: {
    id: "S1 Rekayasa Perangkat Lunak",
    en: "B.Sc. in Software Engineering",
  },
  gpa: "3.82 / 4.00",
  photo: "/images/photo-upi.jpg",
  avatar: "/images/avatar-anime.png",
  logo: "/images/logo.png",
  cvPath: "/cv/CV_Dinda.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/dinda-zahra-025402307/",
    linkedinLabel: "dindazahra",
    github: "https://github.com/dindazahrars",
    githubLabel: "dindazahrars",
    instagram: "https://www.instagram.com/dindazhrs",
    instagramLabel: "@dindazhrs",
    portfolio: "https://dindazahrars.vercel.app",
  },
  roles: {
    id: [
      "Project Manager & System Analyst",
      "Quality Assurance Engineer",
      "Web & Frontend Developer",
    ],
    en: [
      "Project Manager & System Analyst",
      "Quality Assurance Engineer",
      "Web & Frontend Developer",
    ],
  },
  availability: {
    id: "Terbuka untuk Peluang Kerja & Kolaborasi",
    en: "Open for Full-Time, Internship & Collaboration",
  },
  bioShort: {
    id: "Mahasiswa tingkat akhir S1 Rekayasa Perangkat Lunak UPI (IPK 3.82/4.00) yang berpengalaman menjembatani kebutuhan bisnis, dokumentasi sistem, pengujian kualitas aplikasi, dan pengembangan web modern.",
    en: "Final-year Software Engineering student at Universitas Pendidikan Indonesia (GPA 3.82/4.00) bridging business requirements, system documentation, QA rigor, and modern web engineering.",
  },
  bioFull: {
    id: "Mahasiswa tingkat akhir S1 Rekayasa Perangkat Lunak Universitas Pendidikan Indonesia yang memiliki pengalaman melalui proyek industri dan akademik dalam pengembangan perangkat lunak. Terbiasa menganalisis kebutuhan pengguna, menyusun dokumentasi sistem dan produk (PRD, TRD, ERD, UML), melakukan pengujian aplikasi (Manual, Postman API, Playwright, UAT/SIT), serta berkolaborasi dengan stakeholder dan tim pengembang untuk menghasilkan solusi yang tepat sasaran sesuai kebutuhan bisnis.",
    en: "Final-year Software Engineering undergraduate at Universitas Pendidikan Indonesia with hands-on industry and academic experience across the full software delivery lifecycle. Experienced in analyzing user needs, authoring product and system documentation (PRD, TRD, ERD, UML), executing thorough QA testing (Manual, Postman API, Playwright, UAT/SIT), and collaborating closely with stakeholders and engineers to ship business-aligned digital products.",
  },
};

export const marqueeSkills = [
  "Project Management",
  "PRD & TRD",
  "System Analysis",
  "ERD & UML",
  "Quality Assurance",
  "Playwright",
  "Postman API",
  "UAT & SIT",
  "Next.js",
  "TypeScript",
  "React.js",
  "Laravel",
  "Tailwind CSS",
  "PostgreSQL",
  "MySQL",
  "Supabase",
  "Figma",
  "Agile Scrum",
];

export const educationList: EducationItem[] = [
  {
    id: "upi",
    institution: "Universitas Pendidikan Indonesia",
    degree: {
      id: "S1 Rekayasa Perangkat Lunak",
      en: "B.Sc. in Software Engineering",
    },
    period: {
      id: "2023 – Sekarang",
      en: "2023 – Present",
    },
    gpa: "IPK 3.82 / 4.00",
    highlights: {
      id: [
        "Fokus pada Rekayasa Perangkat Lunak, Analisis & Pemodelan Sistem, Manajemen Proyek TI, dan Quality Assurance.",
        "Aktif di HIMARPL UPI Cibiru, RPL Student Club, serta 16+ kepanitiaan kampus.",
      ],
      en: [
        "Focused on Software Engineering, System Analysis & Modeling, IT Project Management, and Quality Assurance.",
        "Active in HIMARPL UPI Cibiru, RPL Student Club, and 16+ campus committees.",
      ],
    },
  },
  {
    id: "smkn46",
    institution: "SMK Negeri 46 Jakarta",
    degree: {
      id: "Rekayasa Perangkat Lunak",
      en: "Software Engineering Vocational High School",
    },
    period: {
      id: "2020 – 2023",
      en: "2020 – 2023",
    },
    highlights: {
      id: [
        "Fondasi kuat dalam pemrograman web, basis data relasional, serta praktik kerja industri sebagai Software Developer Intern.",
      ],
      en: [
        "Strong foundation in web development, relational databases, and industry internship as a Software Developer Intern.",
      ],
    },
  },
];

export const workExperiences: WorkExperienceItem[] = [
  {
    id: "indi-tech",
    role: {
      id: "Project Manager Intern",
      en: "Project Manager Intern",
    },
    company: "PT Indi Technology Internasional",
    period: {
      id: "Februari 2026 – Juli 2026",
      en: "February 2026 – July 2026",
    },
    type: {
      id: "Magang Industri",
      en: "Industry Internship",
    },
    location: "Indonesia",
    summary: {
      id: "Menangani analisis kebutuhan bisnis, penyusunan dokumen teknis & produk, pengujian kualitas end-to-end (UAT, SIT, API), hingga dokumentasi implementasi produksi.",
      en: "Led business requirement analysis, technical & product documentation, end-to-end quality assurance (UAT, SIT, API), and production rollout documentation.",
    },
    highlights: {
      id: [
        "Menganalisis kebutuhan bisnis bersama stakeholder dan menyusun Product Requirement Document (PRD) serta Technical Requirement Document (TRD) sebagai acuan pengembangan aplikasi.",
        "Merancang artefak analisis sistem meliputi ERD, Activity Diagram, User Flow, dan Wireframe untuk mendukung implementasi sistem.",
        "Menyusun dan melaksanakan User Acceptance Testing (UAT), System Integration Testing (SIT), Manual Testing, dan API Testing menggunakan Postman.",
        "Mendokumentasikan bug, melakukan koordinasi dengan developer selama proses perbaikan, serta memastikan seluruh issue telah terselesaikan melalui retesting.",
        "Menyusun dokumentasi implementasi seperti User Access Review (UAR), Post Implementation Review (PIR), Program Transfer File (PTF), Installation Instruction, dan Manual Book.",
      ],
      en: [
        "Analyzed business requirements with stakeholders and authored Product Requirement Documents (PRD) and Technical Requirement Documents (TRD) to guide engineering.",
        "Designed system analysis artifacts including ERD, Activity Diagrams, User Flows, and Wireframes to support clean system implementation.",
        "Planned and executed User Acceptance Testing (UAT), System Integration Testing (SIT), Manual Testing, and API Testing via Postman.",
        "Logged and tracked defects, coordinated directly with developers during fixes, and verified issue closure through structured retesting.",
        "Authored implementation & handover documentation including User Access Review (UAR), Post Implementation Review (PIR), Program Transfer File (PTF), Installation Instructions, and Manual Books.",
      ],
    },
    deliverables: [
      "PRD & TRD",
      "ERD & Activity Diagram",
      "User Flow & Wireframe",
      "UAT & SIT",
      "Postman API Testing",
      "UAR / PIR / PTF",
      "Manual Book",
    ],
    accent: "violet",
  },
  {
    id: "data-kusuma",
    role: {
      id: "Software Developer Intern",
      en: "Software Developer Intern",
    },
    company: "PT Data Kusuma Sinergi",
    period: {
      id: "Januari 2023 – Februari 2023",
      en: "January 2023 – February 2023",
    },
    type: {
      id: "Magang Industri",
      en: "Industry Internship",
    },
    location: "Jakarta, Indonesia",
    summary: {
      id: "Mengembangkan fitur aplikasi web berbasis Laravel dari rancangan Figma hingga integrasi REST API dan database MySQL.",
      en: "Built production web application features with Laravel from Figma handoffs through REST API and MySQL database integration.",
    },
    highlights: {
      id: [
        "Mengembangkan fitur website menggunakan Laravel berdasarkan kebutuhan pengguna.",
        "Mengimplementasikan antarmuka responsif dari desain Figma menggunakan Bootstrap.",
        "Mengintegrasikan REST API dan MySQL untuk mendukung pertukaran data antar sistem.",
      ],
      en: [
        "Developed custom web application features using Laravel aligned with user requirements.",
        "Translated Figma UI designs into responsive web interfaces using Bootstrap.",
        "Integrated REST APIs and MySQL databases to enable seamless cross-system data exchange.",
      ],
    },
    deliverables: ["Laravel", "PHP", "Bootstrap", "Figma to Code", "REST API", "MySQL"],
    accent: "rose",
  },
];

export const projectsList: ProjectItem[] = [
  {
    id: "pijar-berdaya",
    title: "Pijar Berdaya Indonesia",
    subtitle: {
      id: "Platform Beasiswa & Sistem Registrasi Terpadu",
      en: "Scholarship Platform & Dynamic Registration System",
    },
    role: {
      id: "Frontend Developer",
      en: "Frontend Developer",
    },
    year: "2025",
    status: "LIVE",
    image: "/images/projects/pbi.png",
    liveUrl: "https://pijarberdaya.id/",
    summary: {
      id: "Membangun landing page responsif serta sistem registrasi beasiswa dengan fitur Autosave dan Dynamic Rendering Components yang tersinkronisasi melalui REST API.",
      en: "Built a responsive scholarship portal and registration workflow featuring real-time Autosave, Dynamic Rendering Components across input types, and REST API data sync.",
    },
    highlights: {
      id: [
        "Mengembangkan sistem registrasi dan landing page responsif menggunakan Next.js dan TypeScript.",
        "Mengimplementasikan fitur Autosave untuk mencegah kehilangan progres pengisian formulir pendaftar.",
        "Membangun Dynamic Rendering Components yang fleksibel untuk berbagai tipe input formulir.",
        "Mengintegrasikan REST API untuk sinkronisasi data aplikasi secara real-time.",
      ],
      en: [
        "Developed a responsive scholarship landing page and multi-step registration system with Next.js and TypeScript.",
        "Implemented automatic Autosave functionality so applicants never lose form progress.",
        "Engineered Dynamic Rendering Components capable of handling diverse configurable input schemas.",
        "Integrated REST APIs for reliable application data synchronization.",
      ],
    },
    impact: [
      { label: { id: "Peran Utama", en: "Primary Role" }, value: "Frontend Dev" },
      { label: { id: "Fitur Kunci", en: "Key Feature" }, value: "Autosave + Dynamic UI" },
      { label: { id: "Status", en: "Status" }, value: "Production Live" },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    accent: "emerald",
  },
  {
    id: "asvada",
    title: "Asvada",
    subtitle: {
      id: "Platform Rekomendasi Resep Berbasis Data & Preferensi Nutrisi",
      en: "Data-Driven Culinary & Nutrition Recipe Recommendation Platform",
    },
    role: {
      id: "Project Manager",
      en: "Project Manager",
    },
    year: "2025",
    status: "LIVE",
    image: "/images/projects/asvada.png",
    liveUrl: "https://asvada-navasena.vercel.app/",
    repoUrl: "https://github.com/dindazahrars/Asvada",
    summary: {
      id: "Memimpin pengembangan aplikasi rekomendasi resep menggunakan metodologi Agile (Scrum) dari perencanaan hingga deployment, termasuk autentikasi Google, fitur favorit, dan kurasi dataset.",
      en: "Led end-to-end Agile (Scrum) product delivery from sprint planning to Vercel deployment, featuring Google Auth, recipe recommendation filters, favorites, and curated dataset cleaning.",
    },
    highlights: {
      id: [
        "Memimpin pengembangan proyek menggunakan metodologi Agile (Scrum) dari tahap perencanaan hingga deployment.",
        "Mengembangkan fitur Google Authentication, sistem rekomendasi resep berdasarkan rasa & nutrisi, serta penyimpanan resep favorit.",
        "Melakukan pengumpulan dan pembersihan dataset resep untuk meningkatkan akurasi dan kualitas data aplikasi.",
      ],
      en: [
        "Led the full project lifecycle using Agile (Scrum) methodology from sprint planning through production deployment.",
        "Built Google Authentication, flavor & nutrition-aware recipe recommendation features, and saved favorites.",
        "Performed dataset collection and data cleaning to improve recommendation quality and data consistency.",
      ],
    },
    impact: [
      { label: { id: "Peran Utama", en: "Primary Role" }, value: "Project Manager" },
      { label: { id: "Metodologi", en: "Methodology" }, value: "Agile Scrum" },
      { label: { id: "Deploy", en: "Deployment" }, value: "Supabase + Vercel" },
    ],
    techStack: ["Next.js", "PostgreSQL", "Supabase", "Tailwind CSS", "Git", "Vercel"],
    accent: "amber",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "pm",
    title: {
      id: "Analisis & Manajemen Proyek",
      en: "System Analysis & Project Management",
    },
    subtitle: {
      id: "Menerjemahkan kebutuhan bisnis menjadi spesifikasi terstruktur yang siap dieksekusi tim.",
      en: "Translating business objectives into clear, build-ready product and system specifications.",
    },
    iconKey: "pm",
    groups: [
      {
        label: { id: "Analisis & Pemodelan", en: "Analysis & Modeling" },
        items: [
          "Analisis Kebutuhan",
          "Pengumpulan Kebutuhan Pengguna",
          "Analisis Proses Bisnis",
          "Pemodelan Sistem (ERD, UML, Activity Diagram)",
          "User Flow & Perancangan Wireframe",
        ],
      },
      {
        label: { id: "Dokumentasi & Metodologi", en: "Documentation & Delivery" },
        items: [
          "PRD & TRD",
          "Penyusunan Dokumentasi Sistem",
          "UAR, PIR & PTF",
          "Manual Book & Installation Guide",
          "Agile (Scrum)",
        ],
      },
    ],
  },
  {
    id: "qa",
    title: {
      id: "Quality Assurance",
      en: "Quality Assurance & Testing",
    },
    subtitle: {
      id: "Menjaga keandalan rilis melalui pengujian manual, API, otomatisasi, hingga verifikasi stakeholder.",
      en: "Safeguarding release reliability across manual, API, automated, and stakeholder acceptance testing.",
    },
    iconKey: "qa",
    groups: [
      {
        label: { id: "Jenis Pengujian", en: "Testing Disciplines" },
        items: [
          "Pengujian Manual",
          "Pengujian API (Postman)",
          "Pengujian Otomatis (Playwright)",
          "User Acceptance Testing (UAT)",
          "System Integration Testing (SIT)",
          "Regression Testing",
        ],
      },
      {
        label: { id: "Kualitas & Pelacakan", en: "Defect Management" },
        items: [
          "Pelaporan & Dokumentasi Bug",
          "Retesting & Issue Verification",
          "Test Case Authoring",
        ],
      },
    ],
  },
  {
    id: "web",
    title: {
      id: "Website Development",
      en: "Website Development",
    },
    subtitle: {
      id: "Membangun antarmuka responsif dan integrasi backend yang bersih, cepat, serta terstruktur.",
      en: "Engineering responsive frontends and structured backend integrations for modern web apps.",
    },
    iconKey: "web",
    groups: [
      {
        label: { id: "Bahasa Pemrograman", en: "Programming Languages" },
        items: ["TypeScript", "JavaScript", "PHP", "Java", "Python"],
      },
      {
        label: { id: "Framework & Teknologi", en: "Frameworks & Technologies" },
        items: ["Next.js", "React.js", "Laravel", "Tailwind CSS", "Bootstrap", "REST API"],
      },
      {
        label: { id: "Basis Data", en: "Databases" },
        items: ["PostgreSQL", "MySQL", "Supabase"],
      },
    ],
  },
  {
    id: "tools",
    title: {
      id: "Tools & Kolaborasi",
      en: "Tools & Productivity",
    },
    subtitle: {
      id: "Perangkat desain, kolaborasi dokumentasi, versi kode, dan deployment harian.",
      en: "Everyday toolkit for UI design, API validation, version control, and team documentation.",
    },
    iconKey: "tools",
    groups: [
      {
        label: { id: "Desain & Dev Tools", en: "Design & Engineering Tools" },
        items: ["Figma", "Postman", "Git & GitHub", "Vercel", "Canva"],
      },
      {
        label: { id: "Dokumentasi & Workspace", en: "Documentation & Workspace" },
        items: ["Notion", "Microsoft Office", "Google Workspace"],
      },
    ],
  },
];

export const organizationsList: OrganizationItem[] = [
  {
    id: "himarpl",
    name: "HIMARPL UPI Cibiru",
    role: {
      id: "Staff Administrasi dan Kesekretariatan",
      en: "Administration & Secretariat Staff",
    },
    period: "2025",
    highlights: {
      id: [
        "Mengelola administrasi organisasi, surat-menyurat, notulensi rapat, dan arsip dokumen.",
        "Menyusun proposal, LPJ, serta dokumen pendukung kegiatan organisasi.",
        "Berkoordinasi dengan pengurus untuk mendukung kelancaran pelaksanaan program kerja dan operasional organisasi.",
      ],
      en: [
        "Managed organizational administration, official correspondence, meeting minutes, and document archives.",
        "Prepared event proposals, accountability reports (LPJ), and supporting operational documents.",
        "Coordinated across board divisions to ensure smooth execution of organizational work programs.",
      ],
    },
    tags: ["Administrasi", "Proposal & LPJ", "Koordinasi Tim"],
  },
  {
    id: "rpl-sc",
    name: "RPL Student Club UPI Cibiru",
    role: {
      id: "Content Creator",
      en: "Content Creator",
    },
    period: "2025",
    highlights: {
      id: [
        "Mendesain feed Instagram untuk berbagai kebutuhan publikasi organisasi, seperti kegiatan, penghargaan, dan informasi akademik.",
        "Membuat konten visual sesuai arahan dosen dan pengurus organisasi.",
        "Menggunakan Canva dan Figma untuk menghasilkan desain yang konsisten dengan identitas organisasi.",
      ],
      en: [
        "Designed Instagram feeds for organizational publications including campus events, achievements, and academic announcements.",
        "Produced visual content aligned with lecturer and board direction.",
        "Leveraged Canva and Figma to maintain consistent visual brand identity across publications.",
      ],
    },
    tags: ["Figma", "Canva", "Visual Identity", "Social Media"],
  },
];

export const committeeExperiences: CommitteeItem[] = [
  // 2025
  {
    id: 1,
    title: "Mabim RPL 2025",
    role: "Ketua Divisi Dekorasi",
    organization: "Prodi RPL UPI",
    date: "September 2025",
    year: "2025",
    description: {
      id: "Memimpin divisi dekorasi dalam acara Masa Bimbingan mahasiswa baru RPL 2025.",
      en: "Led the decoration division for the 2025 Software Engineering freshman orientation.",
    },
    certificate: "/certificates/mabim-2025.jpg",
    skills: ["Leadership", "Desain Visual", "Manajemen Tim"],
  },
  {
    id: 2,
    title: "RPL Goes to School 2025",
    role: "Sekretaris",
    organization: "Prodi RPL UPI",
    date: "September 2025",
    year: "2025",
    description: {
      id: "Mengelola administrasi dan dokumentasi acara sosialisasi Prodi RPL ke sekolah-sekolah.",
      en: "Managed administration and documentation for high-school outreach sessions.",
    },
    certificate: "/certificates/gts-2025.jpg",
    skills: ["Administrasi", "Dokumentasi", "Koordinasi"],
  },
  {
    id: 3,
    title: "Funmatch HIMARPL 2025",
    role: "Sekretaris",
    organization: "HIMARPL UPI",
    date: "November 2025",
    year: "2025",
    description: {
      id: "Bertanggung jawab atas administrasi dan kesekretariatan acara olahraga HIMARPL.",
      en: "Handled secretariat and administrative coordination for the HIMARPL sports event.",
    },
    certificate: "/certificates/funmatch-2025.jpg",
    skills: ["Event Management", "Administrasi", "Koordinasi"],
  },
  {
    id: 4,
    title: "Dies Natalis RPL 2025",
    role: "Sekretaris",
    organization: "Prodi RPL UPI",
    date: "Juni 2025",
    year: "2025",
    description: {
      id: "Mengelola administrasi dan dokumentasi acara Dies Natalis RPL ke-6.",
      en: "Managed documentation and secretariat workflows for the 6th RPL Anniversary.",
    },
    certificate: "/certificates/diesnatalis-2025.jpg",
    skills: ["Administrasi", "Event Management", "Dokumentasi"],
  },
  {
    id: 5,
    title: "Arak-arakan Gelombang 2 2025",
    role: "Sekretaris",
    organization: "Prodi RPL UPI",
    date: "Juni 2025",
    year: "2025",
    description: {
      id: "Mengelola administrasi kepanitiaan arak-arakan wisuda gelombang 2.",
      en: "Managed committee administration for the wave-2 graduation celebration.",
    },
    certificate: "/certificates/arak-arakan-2025.jpg",
    skills: ["Administrasi", "Koordinasi", "Dokumentasi"],
  },
  {
    id: 6,
    title: "Makrab HIMARPL 2025",
    role: "Staff Divisi Manajemen Acara",
    organization: "HIMARPL UPI",
    date: "April 2025",
    year: "2025",
    description: {
      id: "Mengelola dan mengkoordinasi jalannya acara Makrab HIMARPL 2025.",
      en: "Coordinated event schedules and execution for HIMARPL 2025 gathering.",
    },
    certificate: "/certificates/makrab-2025.jpg",
    skills: ["Event Management", "Koordinasi", "Problem Solving"],
  },
  {
    id: 7,
    title: "RPL Berbagi 2025",
    role: "Sekretaris",
    organization: "Prodi RPL UPI",
    date: "Maret 2025",
    year: "2025",
    description: {
      id: "Mengelola administrasi kegiatan sosial RPL Berbagi di bulan Ramadhan.",
      en: "Managed administrative planning for the Ramadhan social charity program.",
    },
    certificate: "/certificates/rpl-berbagi-2025.jpg",
    skills: ["Administrasi", "Social Work", "Koordinasi"],
  },
  // 2024
  {
    id: 8,
    title: "Latihan Kepemimpinan Mahasiswa 2024",
    role: "Divisi Publikasi dan Dokumentasi",
    organization: "BEM UPI Kampus Cibiru",
    date: "Desember 2024",
    year: "2024",
    description: {
      id: "Mengelola publikasi dan dokumentasi kegiatan LKM XXXIV.",
      en: "Managed publication and documentation for the LKM XXXIV leadership training.",
    },
    certificate: "/certificates/lkm-2024.jpg",
    skills: ["Publikasi", "Dokumentasi", "Content Creation"],
  },
  {
    id: 9,
    title: "RPL Goes to School 2024",
    role: "Staff Acara",
    organization: "Prodi RPL UPI",
    date: "November 2024",
    year: "2024",
    description: {
      id: "Mengkoordinasi tim dan mengelola jalannya acara sosialisasi prodi.",
      en: "Coordinated session rundowns for program outreach to partner high schools.",
    },
    certificate: "/certificates/gts-2024.jpg",
    skills: ["Event Management", "Koordinasi", "Public Speaking"],
  },
  {
    id: 10,
    title: "Mabim RPL 2024",
    role: "Panitia",
    organization: "Prodi RPL UPI",
    date: "November 2024",
    year: "2024",
    description: {
      id: "Terlibat dalam kepanitiaan acara Masa Bimbingan mahasiswa baru RPL.",
      en: "Contributed to committee operations for the 2024 freshman orientation.",
    },
    certificate: "/certificates/mabim-2024.jpg",
    skills: ["Event Management", "Teamwork", "Koordinasi"],
  },
  {
    id: 11,
    title: "Ekspedisi Biru 2024",
    role: "Divisi Keamanan",
    organization: "UPI Kampus Cibiru",
    date: "Oktober 2024",
    year: "2024",
    description: {
      id: "Bertanggung jawab atas keamanan dan kenyamanan peserta acara.",
      en: "Ensured participant safety and order throughout the campus orientation event.",
    },
    certificate: "/certificates/eb-2024.jpg",
    skills: ["Crisis Management", "Leadership", "Koordinasi"],
  },
  {
    id: 12,
    title: "Dies Natalis RPL 2024",
    role: "Staff Divisi Pameran",
    organization: "Prodi RPL UPI",
    date: "Juni 2024",
    year: "2024",
    description: {
      id: "Mengatur dan mengelola pameran karya mahasiswa dalam acara Dies Natalis.",
      en: "Curated and coordinated the student showcase exhibition at Dies Natalis.",
    },
    certificate: "/certificates/diesnatalis-2024.jpg",
    skills: ["Exhibition", "Kurasi", "Presentasi"],
  },
  {
    id: 13,
    title: "Pemilihan Umum BEM 2024",
    role: "Panitia",
    organization: "DPM UPI Kampus Cibiru",
    date: "Januari 2024",
    year: "2024",
    description: {
      id: "Terlibat dalam kepanitiaan pemilihan ketua dan wakil ketua BEM.",
      en: "Served on the organizing committee for the student executive board election.",
    },
    certificate: "/certificates/kpu-2024.jpg",
    skills: ["Event Management", "Administrasi", "Koordinasi"],
  },
  // 2023
  {
    id: 14,
    title: "MUMAS RPL 2023",
    role: "Staff Divisi Keamanan",
    organization: "HIMARPL UPI",
    date: "Desember 2023",
    year: "2023",
    description: {
      id: "Menjaga keamanan dan ketertiban selama acara Musyawarah Mahasiswa RPL.",
      en: "Maintained order and logistics during the annual student congress.",
    },
    certificate: "/certificates/mumas-2023.jpg",
    skills: ["Problem Solving", "Komunikasi", "Koordinasi"],
  },
  {
    id: 15,
    title: "Ekspedisi Biru 2023",
    role: "Staff Divisi PDD",
    organization: "BEM UPI Kampus Cibiru",
    date: "Desember 2023",
    year: "2023",
    description: {
      id: "Mengelola publikasi dan dokumentasi acara penerimaan mahasiswa baru.",
      en: "Managed visual publications and event photography for freshman onboarding.",
    },
    certificate: "/certificates/eb-2023.jpg",
    skills: ["Dokumentasi", "Social Media", "Content Creation"],
  },
  {
    id: 16,
    title: "RPL Goes to School 2023",
    role: "Panitia",
    organization: "Prodi RPL UPI",
    date: "November 2023",
    year: "2023",
    description: {
      id: "Terlibat dalam kepanitiaan acara sosialisasi program studi RPL ke sekolah-sekolah.",
      en: "Assisted with outreach sessions introducing Software Engineering to schools.",
    },
    certificate: "/certificates/gts-2023.jpg",
    skills: ["Event Management", "Koordinasi", "Public Relations"],
  },
];
