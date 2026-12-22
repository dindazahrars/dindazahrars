# Dinda Zahra Rama Sabila — Galaxy Odyssey Portfolio

Interactive game-inspired personal portfolio website for **Dinda Zahra Rama Sabila** — Final-year Software Engineering student at Universitas Pendidikan Indonesia (IPK 3.82/4.00) with experience across **Project Management**, **System Analysis**, **Quality Assurance**, and **Web Development**.

Live URL: [https://dindazahrars.vercel.app](https://dindazahrars.vercel.app)

## Highlights

- **Persona-Meets-Galaxy OS Experience**:
  - **Rocket Launch Opening Sequence (`DZ-01`)** with plasma thrusters, warp stars, exhaust smoke, and replay support (`R`).
  - **Full-Screen Galaxy Hub Command Menu** featuring Dinda's transparent anime avatar in front of 6 live animated 3D-shaded planets (`Astraea-I`, `Kronos-II`, `Solaris-III`, `Nebula-IV`, `Lumina-V`, `Beacon-VI`), dynamic angled JRPG menu stack, watermark sector numbers (`01`–`06`), and hyperspace warp portal transitions.
  - **Synthesized Zero-Latency Web Audio SFX** (`hover`, `confirm`, `warp`, `back`) with mute toggle (`M`).
  - **Full Keyboard + Mouse Controls**: `↑ / ↓` select, `ENTER` enter planet, `← / →` step through story chapters, `ESC` back to Galaxy Hub, `C` open CV modal, `R` replay rocket launch.
- **Cosmic Bookshelf & 3D Page-Flip Certificate Album (Sector 05)**:
  - Interactive 3D cosmic library shelf holding 4 collectible hardcover volumes (`VOL. I CHRONICLE 2025`, `VOL. II CHRONICLE 2024`, `VOL. III GENESIS 2023`, `COMPLETE ARCHIVE`) with hover pull-out physics.
  - Opening any volume reveals a two-page 3D hardcover certificate album where visitors can flip/swipe page-by-page (`drag`, `← / →` keys, page tabs, and synthesized `pageFlip` Web Audio swoosh), zoom fullscreen, or download any certificate — paired with dedicated **Guild Dossiers** for HIMARPL UPI Cibiru & RPL Student Club.
- **100% CV-Aligned & Bilingual (ID / EN)**:
  - Education (UPI IPK 3.82/4.00 & SMKN 46 Jakarta), Industry Internships (PT Indi Technology Internasional PM Intern & PT Data Kusuma Sinergi Software Dev Intern), Featured Live Projects (Pijar Berdaya Indonesia & Asvada), Structured Skills Matrix (PM/Analysis, QA with Playwright & Postman, Web Dev, Tools), Organizations, and Direct Comms Terminal (Email, WhatsApp, LinkedIn, GitHub, Instagram).

## Tech Stack

- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS, `clsx`, `tailwind-merge`
- **Motion, Audio & UX**: Framer Motion, HTML5 Canvas Starfield, Web Audio API SFX, Lucide React, Sonner, Canvas Confetti

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Updating the CV PDF

Replace `public/cv/CV_Dinda.pdf` with your latest CV PDF file so the built-in CV preview modal and download button always serve your newest version.
