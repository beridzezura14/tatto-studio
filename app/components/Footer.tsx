"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { copy } = useLanguage();
  const navItems = [
    { label: copy.header.artist, href: "/artist" },
    { label: copy.header.gallery, href: "/gallery" },
    { label: copy.header.booking, href: "/#booking" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#050505] px-6 pb-10 pt-28 text-[#f5f1ea] md:px-10">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-3xl" />

      <div className="mx-auto max-w-7xl border-t border-white/10 pt-14">
        <div className="grid gap-16 md:grid-cols-[1fr_0.8fr]">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="text-6xl font-black uppercase leading-[0.85] tracking-[-0.08em] md:text-8xl"
            >
              INK/NOIR
            </motion.h2>

            <p className="mt-8 max-w-md text-base leading-8 text-white/50">
              {copy.footer.text}
            </p>

            <Link
              href="/#booking"
              className="group relative mt-10 inline-block text-xs font-black uppercase tracking-[0.35em] text-[#f5f1ea]"
            >
              {copy.footer.cta}
              <span className="absolute -bottom-3 left-0 h-[1px] w-full bg-[#f5f1ea] transition-transform duration-300 group-hover:scale-x-50" />
            </Link>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.4em] text-white/30">
                {copy.footer.navigation}
              </p>

              <div className="space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block text-sm uppercase tracking-[0.25em] text-white/60 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.4em] text-white/30">
                {copy.footer.contact}
              </p>

              <div className="space-y-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-sm uppercase tracking-[0.25em] text-white/60 transition hover:text-white"
                >
                  Instagram
                </a>

                <a
                  href="mailto:info@inknoir.com"
                  className="block text-sm uppercase tracking-[0.25em] text-white/60 transition hover:text-white"
                >
                  info@inknoir.com
                </a>

                <a
                  href="tel:+995555000000"
                  className="block text-sm uppercase tracking-[0.25em] text-white/60 transition hover:text-white"
                >
                  +995 555 00 00 00
                </a>

                <p className="text-sm uppercase tracking-[0.25em] text-white/60">
                  {copy.footer.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 text-[10px] uppercase tracking-[0.35em] text-white/25 md:flex-row md:items-center md:justify-between">
          <p>{copy.footer.copyright}</p>
          <p>{copy.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
