"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

export default function SiteLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(false), 1700);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-6%" }}
          transition={{ duration: 0.75, ease }}
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#030303] text-[#f5f1ea]"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/[0.04]" />

          <div className="relative flex min-h-[360px] w-full max-w-[720px] flex-col items-center justify-center px-6">
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease }}
              className="relative grid h-48 w-48 place-items-center sm:h-56 sm:w-56"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.45, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-white/10 border-t-white/80"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-6 rounded-full border border-white/10 border-b-white/70"
              />
              <div className="text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.45em] text-white/35">
                  Tattoo Studio
                </p>
                <motion.p
                  initial={{ letterSpacing: "0.7em", opacity: 0 }}
                  animate={{ letterSpacing: "0.28em", opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.15, ease }}
                  className="mt-4 text-2xl font-black uppercase"
                >
                  INK/NOIR
                </motion.p>
              </div>
            </motion.div>

            <div className="mt-10 h-px w-full max-w-xs overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.2, repeat: Infinity, ease }}
                className="h-full w-1/2 bg-white/75"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
