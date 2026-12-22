"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "./LanguageContext";

/**
 * Persona-3-Reload-inspired circular warp transition reimagined as a
 * Cosmic Hyperspace Portal Jump between the Galaxy Hub and Planet Sectors.
 */
export default function WarpPortal() {
  const { warping, warpColor } = useApp();

  return (
    <AnimatePresence>
      {warping && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="pointer-events-none fixed inset-0 z-[110] flex items-center justify-center overflow-hidden"
        >
          {/* Expanding Cosmic Portal Iris */}
          <motion.div
            initial={{ scale: 0.05, opacity: 0.95 }}
            animate={{ scale: 3.4, opacity: [0.95, 1, 0] }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: `radial-gradient(circle, #ffffff 0%, ${warpColor} 32%, #070614 68%, #04040a 100%)`,
            }}
            className="h-[90vmax] w-[90vmax] rounded-full shadow-[0_0_120px_rgba(167,139,250,0.8)]"
          />

          {/* Spinning Shockwave Ring */}
          <motion.div
            initial={{ scale: 0.15, rotate: 0, opacity: 1 }}
            animate={{ scale: 2.6, rotate: 160, opacity: 0 }}
            transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
            style={{ borderColor: warpColor }}
            className="absolute h-64 w-64 rounded-full border-4 border-dashed"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
