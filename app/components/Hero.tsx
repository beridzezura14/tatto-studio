"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const { copy, language } = useLanguage();
  const isGeorgian = language === "ka";

  return (
    <section className="relative overflow-hidden bg-[#050505] text-[#f5f1ea]">
      {/* subtle glow */}
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-white/[0.03] blur-3xl" />

      {/* hero */}
      <div className="relative z-20 flex min-h-screen items-center px-6 pb-24 pt-40 md:px-10 md:pb-20 md:pt-44">
        <div className="relative w-full">
          {/* image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            className="pointer-events-none absolute right-[4%] top-[52%] z-10 w-[38vw] max-w-[420px] -translate-y-1/2 opacity-70 md:opacity-100"
          >
            <div className="relative overflow-hidden rounded-[2rem]">
              <img
                src="https://images.unsplash.com/photo-1542727365-19732a80dcfd?q=80&w=1200&auto=format&fit=crop"
                alt="Tattoo Artist"
                className="aspect-[3/4] h-full w-full object-cover grayscale"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
            </div>
          </motion.div>

          {/* text */}
          <div className="relative z-20">
            {copy.hero.words.map((word, index) => (
              <div
                key={word}
                className={isGeorgian ? "py-2" : "overflow-hidden"}
              >
                <motion.h1
                  initial={{ y: isGeorgian ? 36 : 140, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 1,
                    delay: index * 0.12,
                    ease,
                  }}
                  className={`text-[18vw] font-black uppercase leading-[0.92] tracking-normal md:text-[10vw] ${
                    index === 1 ? "ml-[10vw]" : ""
                  }`}
                >
                  {word}
                </motion.h1>
              </div>
            ))}
          </div>

          {/* bottom */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="relative z-20 mt-10 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/35">
                {copy.hero.eyebrow}
              </p>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/55 md:text-base">
                {copy.hero.text}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-8">
              <motion.a
                href="#booking"
                whileHover={{ x: 4 }}
                className="group relative text-xs font-black uppercase tracking-[0.35em] text-[#f5f1ea]"
              >
                {copy.hero.book}

                <span className="absolute -bottom-2 left-0 h-[1px] w-full origin-left scale-x-100 bg-[#f5f1ea] transition-transform duration-300 group-hover:scale-x-50" />
              </motion.a>

              <motion.a
                href="https://instagram.com"
                target="_blank"
                whileHover={{ x: 4 }}
                className="group relative text-xs font-black uppercase tracking-[0.35em] text-white/45 transition hover:text-white"
              >
                {copy.hero.instagram}

                <span className="absolute -bottom-2 left-0 h-[1px] w-full origin-left scale-x-0 bg-red-300 transition-transform duration-300 group-hover:scale-x-100" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll */}
      <div className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2">
        <div className="flex flex-col items-center gap-3">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-14 w-[1px] bg-white/20"
          />

          <p className="text-[10px] uppercase tracking-[0.45em] text-white/30">
            {copy.hero.scroll}
          </p>
        </div>
      </div>
    </section>
  );
}
