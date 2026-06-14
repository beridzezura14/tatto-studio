"use client";

import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export default function BookingSection() {
  const { copy } = useLanguage();

  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-[#050505] px-6 py-28 text-[#f5f1ea] md:px-10 md:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-16 border-y border-white/10 py-20 md:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease }}
        >
          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-white/35">
            {copy.booking.eyebrow}
          </p>

          <h2 className="max-w-4xl text-6xl font-black uppercase leading-[0.85] tracking-[-0.08em] md:text-8xl">
            {copy.booking.title}
          </h2>

<p className="mt-8 max-w-md text-base leading-8 text-white/55">
  {copy.booking.text}
</p>

<div className="mt-14 border-t border-white/10">
  {copy.booking.details.map(([label, value]) => (
    <div
      key={label}
      className="flex items-center justify-between border-b border-white/10 py-5"
    >
      <p className="text-[10px] uppercase tracking-[0.4em] text-white/30">
        {label}
      </p>

      {value === "@inknoir" ? (
        <a
          href="https://instagram.com"
          target="_blank"
          className="text-sm uppercase tracking-[0.2em] text-white/70 transition hover:text-white"
        >
          {value}
        </a>
      ) : (
        <p className="text-sm uppercase tracking-[0.2em] text-white/70">
          {value}
        </p>
      )}
    </div>
  ))}
</div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, delay: 0.15, ease }}
          className="space-y-10"
        >
          {/* TOP FIELDS */}
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <label className="mb-4 block text-xs font-black uppercase tracking-[0.35em] text-white/35">
                {copy.booking.fields.name}
              </label>

              <input
                type="text"
                placeholder="Giorgi Beridze"
                className="w-full border-b border-white/15 bg-transparent py-4 text-lg text-white outline-none placeholder:text-white/25 focus:border-red-300"
              />
            </div>

            <div>
              <label className="mb-4 block text-xs font-black uppercase tracking-[0.35em] text-white/35">
                {copy.booking.fields.phone}
              </label>

              <input
                type="text"
                placeholder="555 11 22 33"
                className="w-full border-b border-white/15 bg-transparent py-4 text-lg text-white outline-none placeholder:text-white/25 focus:border-red-300"
              />
            </div>
          </div>

          {/* IDEA */}
          <div>
            <label className="mb-4 block text-xs font-black uppercase tracking-[0.35em] text-white/35">
              {copy.booking.fields.idea}
            </label>

            <textarea
              rows={6}
              placeholder={copy.booking.fields.ideaPlaceholder}
              className="w-full resize-none border-b border-white/15 bg-transparent py-5 text-lg text-white outline-none placeholder:text-white/25 focus:border-red-300"
            />
          </div>

          {/* IMAGE */}
          <div>
            <label className="mb-4 block text-xs font-black uppercase tracking-[0.35em] text-white/35">
              {copy.booking.fields.reference}
            </label>

            <label className="group flex cursor-pointer items-center justify-between border border-white/10 px-6 py-6 transition hover:border-red-300/60">
              <span className="text-sm uppercase tracking-[0.25em] text-white/45 group-hover:text-white">
                {copy.booking.fields.upload}
              </span>

              <Upload
                size={18}
                className="text-white/40 group-hover:text-red-300"
              />

              <input type="file" accept="image/*" className="hidden" />
            </label>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="group relative mt-4 text-xs font-black uppercase tracking-[0.35em] text-[#f5f1ea]"
          >
            {copy.booking.fields.submit}

            <span className="absolute -bottom-3 left-0 h-[1px] w-full bg-[#f5f1ea] transition-transform duration-300 group-hover:scale-x-50" />
          </button>
        </motion.form>
      </div>



      
    </section>
  );
}
