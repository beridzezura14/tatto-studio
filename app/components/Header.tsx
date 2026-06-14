"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useLanguage, type Language } from "./LanguageProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, copy } = useLanguage();

  const navItems = [
    { label: copy.header.home, href: "/" },
    { label: copy.header.artist, href: "/artist" },
    { label: copy.header.gallery, href: "/gallery" },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
        className="fixed left-0 right-0 top-0 z-50 px-4 py-4 md:px-8"
      >
        <div className="flex w-full items-center justify-between border border-white/10 bg-[#050505]/75 px-4 py-3 text-[#f5f1ea] shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl md:px-6">
          <Link href="/" className="group relative z-50 flex items-center gap-3">
            <b className="brand-mark grid h-8 w-8 place-items-center rounded-full border border-white/15 text-[11px] font-black tracking-normal transition group-hover:border-white/40">
              N
            </b>
            <b className="brand-logo text-sm font-black uppercase tracking-[0.35em]">
              INK/NOIR
            </b>
          </Link>

          <div className="hidden items-center gap-5 md:flex">
            <nav className="flex items-center gap-1 border border-white/10 bg-white/[0.03] px-1 py-1 text-[11px] uppercase tracking-[0.18em] text-white/55">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 transition hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <LanguageToggle language={language} setLanguage={setLanguage} />
          </div>

          <div className="relative z-50 flex items-center gap-3 md:hidden">
            <LanguageToggle language={language} setLanguage={setLanguage} />

            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.04] transition hover:border-white/30"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X size={21} className="text-white" />
              ) : (
                <Menu size={21} className="text-white" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-xl"
          >
            <div className="flex min-h-screen flex-col justify-center px-6 pt-24">
              <div className="space-y-7">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 40 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.08,
                      ease,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block border-b border-white/10 pb-5 text-[13vw] font-semibold leading-[1.08] tracking-normal text-[#f5f1ea] transition hover:text-white/60"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-16"
              >
                <p className="text-xs tracking-[0.12em] text-white/35">
                  {copy.header.studio}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

type LanguageToggleProps = {
  language: Language;
  setLanguage: (language: Language) => void;
};

function LanguageToggle({ language, setLanguage }: LanguageToggleProps) {
  return (
    <div className="flex items-center border border-white/10 bg-white/[0.03] p-1 text-[10px] font-black uppercase tracking-[0.16em] text-white/35">
      {(["ka", "en"] as const).map((item) => (
        <button
          key={item}
          onClick={() => setLanguage(item)}
          className={`px-3 py-2 transition ${
            language === item
              ? "bg-white text-black hover:text-black"
              : "hover:text-white"
          }`}
          aria-pressed={language === item}
        >
          {item === "ka" ? "ქარ" : "EN"}
        </button>
      ))}
    </div>
  );
}
