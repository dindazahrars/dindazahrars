"use client";

import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "sonner";
import { AppProvider, useApp } from "@/components/LanguageContext";
import RocketIntro from "@/components/RocketIntro";
import CosmicCanvas from "@/components/CosmicCanvas";
import GalaxyHub from "@/components/GalaxyHub";
import SectorScreen from "@/components/SectorScreen";
import WarpPortal from "@/components/WarpPortal";
import CVModal from "@/components/CVModal";
import { GALAXY_SECTORS } from "@/data/sectors";

function GalaxyShell() {
  const {
    showIntro,
    cvOpen,
    activeSector,
    selectedIndex,
    setSelectedIndex,
    enterSector,
    returnToHub,
    stepSector,
    openCvModal,
    replayIntro,
    toggleSfx,
  } = useApp();

  // Global Persona-Style Keyboard Controls (Arrows, Enter, Esc, R, M, C)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showIntro || cvOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (activeSector === null) {
        if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
          e.preventDefault();
          setSelectedIndex((selectedIndex + 1) % GALAXY_SECTORS.length);
        } else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
          e.preventDefault();
          setSelectedIndex(
            (selectedIndex - 1 + GALAXY_SECTORS.length) % GALAXY_SECTORS.length
          );
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          enterSector(GALAXY_SECTORS[selectedIndex].id);
        } else if (e.key === "r" || e.key === "R") {
          e.preventDefault();
          replayIntro();
        } else if (e.key === "c" || e.key === "C") {
          e.preventDefault();
          openCvModal();
        } else if (e.key === "m" || e.key === "M") {
          e.preventDefault();
          toggleSfx();
        }
      } else {
        if (e.key === "Escape") {
          e.preventDefault();
          returnToHub();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepSector(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepSector(-1);
        } else if (e.key === "m" || e.key === "M") {
          e.preventDefault();
          toggleSfx();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    showIntro,
    cvOpen,
    activeSector,
    selectedIndex,
    setSelectedIndex,
    enterSector,
    returnToHub,
    stepSector,
    openCvModal,
    replayIntro,
    toggleSfx,
  ]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06060B]">
      {/* Act 0: Rocket Launch Boot Screen */}
      <RocketIntro />

      {/* Persistent Live 60fps Space Canvas (Stars, Aurora, Shooting Stars, Stardust) */}
      <CosmicCanvas />

      {/* Subtle Global Film Grain */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-30" />

      {/* Act 1 (Galaxy Hub Menu) <-> Act 2 (6 Planet Sector Screens) */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeSector === null ? (
            <GalaxyHub key="galaxy-hub" />
          ) : (
            <SectorScreen key={activeSector} sectorId={activeSector} />
          )}
        </AnimatePresence>
      </main>

      {/* Hyperspace Warp Portal Transition */}
      <WarpPortal />

      {/* CV Preview & Download Modal */}
      <CVModal />
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#13131A",
            color: "#FAFAFA",
            border: "1px solid rgba(255,255,255,0.12)",
          },
        }}
      />
      <GalaxyShell />
    </AppProvider>
  );
}
