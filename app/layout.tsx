import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dindazahrars.vercel.app"),
  title: "Dinda Zahra Rama Sabila — Project Manager, QA & Software Engineer",
  description:
    "Portofolio resmi Dinda Zahra Rama Sabila — Mahasiswa tingkat akhir S1 Rekayasa Perangkat Lunak UPI (IPK 3.82/4.00) dengan pengalaman di Project Management, System Analysis, Quality Assurance (Manual, Postman, Playwright), dan Web Development (Next.js, Laravel, TypeScript).",
  keywords: [
    "Dinda Zahra Rama Sabila",
    "Portfolio",
    "Project Manager",
    "Quality Assurance",
    "System Analyst",
    "Frontend Developer",
    "Next.js",
    "Laravel",
    "Playwright",
    "Universitas Pendidikan Indonesia",
    "Rekayasa Perangkat Lunak",
  ],
  authors: [{ name: "Dinda Zahra Rama Sabila" }],
  icons: {
    icon: [
      { url: "/images/logo.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Dinda Zahra Rama Sabila — Project Manager, QA & Software Engineer",
    description:
      "Bridging business requirements, quality assurance rigor, and modern web engineering.",
    type: "website",
    url: "https://dindazahrars.vercel.app",
    images: [
      {
        url: "/images/photo-upi.jpg",
        width: 1200,
        height: 630,
        alt: "Dinda Zahra Rama Sabila Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinda Zahra Rama Sabila — Portfolio",
    description:
      "Project Manager Intern · Quality Assurance · Web Developer | S1 RPL UPI",
    images: ["/images/photo-upi.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#09090B",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-[#09090B] text-zinc-100 selection:bg-violet-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
