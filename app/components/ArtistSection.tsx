"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export default function ArtistSection() {
  const { copy } = useLanguage();
  const principles = copy.artistSection.principles;

  return (
    <section
      id="artist"
      className="relative overflow-hidden bg-[#050505] px-6 py-28 text-[#f5f1ea] md:px-10 md:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-t-full bg-white/5">
            <img
              src="https://images.unsplash.com/photo-1712027858694-8ad107b64b88?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjEyfHx0YXR0b298ZW58MHx8MHx8fDA%3D"
              alt="Tattoo artist"
              className="h-full w-full object-cover grayscale"
            />
          </div>

          <p className="absolute -right-8 top-1/2 hidden -translate-y-1/2 rotate-90 text-xs uppercase tracking-[0.45em] text-white/25 md:block">
            {copy.artistSection.side}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, delay: 0.1, ease }}
        >
          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-white/35">
            {copy.artistSection.eyebrow}
          </p>

          <h2 className="max-w-3xl text-4xl md:text-6xl font-black uppercase leading-[0.9] tracking-[-0.07em] md:text-7xl">
            {copy.artistSection.title}
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/55">
            {copy.artistSection.text}
          </p>

          <div className="mt-12 border-t border-white/10">
            {principles.map((item, index) => (
              <div
                key={item}
                className="flex items-center justify-between border-b border-white/10 py-6"
              >
                <span className="text-xs uppercase tracking-[0.35em] text-white/30">
                  0{index + 1}
                </span>

                <span className="text-right text-lg font-black uppercase tracking-[-0.03em]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-6">
            <div className="h-[1px] w-20 bg-white/25" />
            <p className="text-xs uppercase tracking-[0.35em] text-white/35">
              {copy.artistSection.note}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
