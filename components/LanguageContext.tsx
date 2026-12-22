"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import type { Locale } from "@/data/portfolio";
import { GALAXY_SECTORS, type SectorId } from "@/data/sectors";
import { sfx } from "@/lib/sfx";

interface AppContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
  cvOpen: boolean;
  openCvModal: () => void;
  closeCvModal: () => void;
  introKey: number;
  showIntro: boolean;
  finishIntro: () => void;
  replayIntro: () => void;
  // Galaxy OS Navigation State
  selectedIndex: number;
  setSelectedIndex: (i: number) => void;
  activeSector: SectorId | null;
  warping: boolean;
  warpColor: string;
  enterSector: (id: SectorId) => void;
  returnToHub: () => void;
  stepSector: (delta: number) => void;
  sfxEnabled: boolean;
  toggleSfx: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("id");
  const [cvOpen, setCvOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(1);

  const [selectedIndex, setSelectedIndexState] = useState(0);
  const [activeSector, setActiveSector] = useState<SectorId | null>(null);
  const [warping, setWarping] = useState(false);
  const [warpColor, setWarpColor] = useState("#A78BFA");
  const [sfxEnabled, setSfxEnabled] = useState(true);

  const toggleLocale = useCallback(() => {
    sfx.hover();
    setLocale((prev) => (prev === "id" ? "en" : "id"));
  }, []);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      sfx.setEnabled(next);
      if (next) sfx.confirm();
      return next;
    });
  }, []);

  const openCvModal = useCallback(() => {
    sfx.confirm();
    setCvOpen(true);
  }, []);

  const closeCvModal = useCallback(() => {
    sfx.back();
    setCvOpen(false);
  }, []);

  const finishIntro = useCallback(() => setShowIntro(false), []);

  const replayIntro = useCallback(() => {
    sfx.warp();
    setActiveSector(null);
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const setSelectedIndex = useCallback((idx: number) => {
    setSelectedIndexState((prev) => {
      if (prev !== idx) sfx.hover();
      return idx;
    });
  }, []);

  const enterSector = useCallback(
    (id: SectorId) => {
      if (warping) return;
      const targetIdx = GALAXY_SECTORS.findIndex((s) => s.id === id);
      if (targetIdx >= 0) {
        setSelectedIndexState(targetIdx);
        setWarpColor(GALAXY_SECTORS[targetIdx].accentHex);
      }
      sfx.confirm();
      sfx.warp();
      setWarping(true);
      window.setTimeout(() => {
        setActiveSector(id);
      }, 240);
      window.setTimeout(() => {
        setWarping(false);
      }, 580);
    },
    [warping]
  );

  const returnToHub = useCallback(() => {
    if (warping || activeSector === null) return;
    sfx.back();
    setWarping(true);
    window.setTimeout(() => {
      setActiveSector(null);
    }, 200);
    window.setTimeout(() => {
      setWarping(false);
    }, 500);
  }, [warping, activeSector]);

  const stepSector = useCallback(
    (delta: number) => {
      if (warping || activeSector === null) return;
      const curr = GALAXY_SECTORS.findIndex((s) => s.id === activeSector);
      const next =
        (curr + delta + GALAXY_SECTORS.length) % GALAXY_SECTORS.length;
      enterSector(GALAXY_SECTORS[next].id);
    },
    [warping, activeSector, enterSector]
  );

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        cvOpen,
        openCvModal,
        closeCvModal,
        introKey,
        showIntro,
        finishIntro,
        replayIntro,
        selectedIndex,
        setSelectedIndex,
        activeSector,
        warping,
        warpColor,
        enterSector,
        returnToHub,
        stepSector,
        sfxEnabled,
        toggleSfx,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
