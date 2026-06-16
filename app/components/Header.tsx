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
  const isGeorgian = language === "ka";

  const navItems = [
    { label: copy.header.home, href: "/" },
    { label: copy.header.artist, href: "/artist" },
    { label: copy.header.gallery, href: "/gallery" },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="fixed left-0 right-0 top-0 z-50 bg-[#050505]/82 px-6 py-6 text-[#f5f1ea] backdrop-blur-md md:px-10"
      >
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="group flex items-center gap-4">
            <b className="brand-logo text-sm font-black uppercase tracking-[0.38em] transition group-hover:text-white/65">
              INK/NOIR
            </b>
            <span className="hidden h-px w-10 bg-white/18 transition group-hover:w-14 group-hover:bg-white/45 md:block" />
            <span className="hidden text-[10px] tracking-[0.16em] text-white/30 md:block">
              Tbilisi Studio
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <nav
              className={`flex items-center gap-8 uppercase text-white/48 ${
                isGeorgian
                  ? "text-[13px] tracking-[0.08em]"
                  : "text-[11px] tracking-[0.22em]"
              }`}
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative py-2 transition hover:text-white"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 hover:w-full" />
                </Link>
              ))}
            </nav>

            <a
              href="#booking"
              className={`border-l border-white/14 pl-8 font-black uppercase text-white transition hover:text-white/55 ${
                isGeorgian
                  ? "text-[13px] tracking-[0.08em]"
                  : "text-[11px] tracking-[0.22em]"
              }`}
            >
              {copy.header.booking}
            </a>

            <LanguageToggle language={language} setLanguage={setLanguage} />
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <LanguageToggle language={language} setLanguage={setLanguage} />
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="text-white"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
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
            className="fixed inset-0 z-40 bg-[#050505] text-[#f5f1ea]"
          >
            <div className="flex min-h-screen flex-col justify-center px-6">
              <div className="space-y-8">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 34 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 34 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.08,
                      ease,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block text-[13vw] font-semibold leading-[1.05] tracking-normal transition hover:text-white/55"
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
                className="mt-20 flex items-center justify-between border-t border-white/12 pt-8"
              >
                <p className="text-xs tracking-[0.14em] text-white/35">
                  {copy.header.studio}
                </p>
                <a
                  href="#booking"
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-black uppercase tracking-[0.2em]"
                >
                  {copy.header.booking}
                </a>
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
    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-white/34">
      {(["ka", "en"] as const).map((item, index) => (
        <button
          key={item}
          onClick={() => setLanguage(item)}
          className={`transition ${
            language === item ? "text-white" : "hover:text-white"
          }`}
          aria-pressed={language === item}
        >
          {item === "ka" ? "ქარ" : "EN"}
          {index === 0 && <span className="ml-2 text-white/20">/</span>}
        </button>
      ))}
    </div>
  );
}
