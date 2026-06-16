"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../components/LanguageProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export default function ArtistPage() {
  const { copy } = useLanguage();
  const facts = copy.artistPage.facts;

  return (
    <main className="bg-[#050505] text-[#f5f1ea]">


      <section className="relative overflow-hidden px-6 pb-28 pt-32 md:px-10 md:pb-36 md:pt-40">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-white/[0.03] blur-3xl" />

        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-[1fr_0.85fr] md:items-end">
            <div>
              <p className="mb-6 text-xs uppercase tracking-[0.45em] text-white/35">
                {copy.artistPage.eyebrow}
              </p>

              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: 140, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, ease }}
                  className="text-[18vw] font-black uppercase leading-[0.82] tracking-[-0.1em] md:text-[10vw]"
                >
                  {copy.artistPage.title[0]}
                </motion.h1>
              </div>

              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: 140, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.12, ease }}
                  className="ml-[8vw] text-[18vw] font-black uppercase leading-[0.82] tracking-[-0.1em] md:text-[10vw]"
                >
                  {copy.artistPage.title[1]}
                </motion.h1>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease }}
              className="max-w-xl text-base leading-8 text-white/55 md:text-lg"
            >
              {copy.artistPage.text}
            </motion.p>
          </div>

          <div className="mt-20 grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-start">
            <motion.div
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-t-full bg-white/5">
                <img
                  src="https://images.unsplash.com/photo-1616879564267-a336232e3a95?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHRhdHRvbyUyMGFydGlzdHxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Tattoo artist"
                  className="h-full w-full object-cover grayscale"
                />
              </div>

              <p className="absolute -right-8 top-1/2 hidden -translate-y-1/2 rotate-90 text-xs uppercase tracking-[0.45em] text-white/25 md:block">
                {copy.artistPage.side}
              </p>
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.55, ease }}
                className="border-t border-white/10"
              >
                {facts.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between border-b border-white/10 py-6"
                  >
                    <p className="text-[10px] uppercase tracking-[0.4em] text-white/30">
                      {label}
                    </p>

                    <p className="text-right text-lg font-black uppercase tracking-[-0.04em] md:text-2xl">
                      {value}
                    </p>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.65, ease }}
                className="mt-16"
              >
                <p className="mb-6 text-xs uppercase tracking-[0.45em] text-white/35">
                  {copy.artistPage.statement}
                </p>

                <h2 className="max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.06em] md:text-6xl">
                  {copy.artistPage.statementTitle}
                </h2>

                <p className="mt-8 max-w-2xl text-base leading-8 text-white/55">
                  {copy.artistPage.statementText}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
