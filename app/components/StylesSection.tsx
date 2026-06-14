"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

const styleImages = [
  {
    image:
      "https://plus.unsplash.com/premium_photo-1707086194263-8ae88d647df7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHRhdHRvb3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1679931608155-9a26a9dccd6a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTN8fHRhdHRvbyUyMGxpbmVzfGVufDB8fDB8fHww",
  },
  {
    image:
      "https://images.unsplash.com/photo-1595970487238-edea22563756?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dGF0dG9vJTIwZ2VvbWV0cnxlbnwwfHwwfHx8MA%3D%3D",
  },
];

export default function StylesSection() {
  const { copy } = useLanguage();
  const styles = copy.styles.items.map((item, index) => ({
    ...item,
    image: styleImages[index].image,
  }));
  const [activeImage, setActiveImage] = useState(styleImages[0].image);

  return (
    <section className="relative overflow-hidden bg-[#050505] px-6 py-28 text-[#f5f1ea] md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20">
          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-white/35">
            {copy.styles.eyebrow}
          </p>

          <h2 className="max-w-5xl text-4xl md:text-6xl font-black uppercase leading-[0.85] tracking-[-0.08em] md:text-8xl">
            {copy.styles.title}
          </h2>
        </div>

        <div className="grid gap-16 md:grid-cols-[1fr_0.8fr]">
          {/* LEFT */}
          <div>
            {styles.map((style, index) => (
              <motion.div
                key={style.title}
                onMouseEnter={() => setActiveImage(style.image)}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer border-t border-white/10 py-10"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-4xl font-black uppercase tracking-[-0.05em] md:text-6xl">
                      {style.title}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
                      {style.desc}
                    </p>
                  </div>

                  <span className="mt-2 text-xs uppercase tracking-[0.35em] text-white/25 transition group-hover:text-white">
                    →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT */}
          <div className="relative hidden md:block">
            <div className="sticky top-24 overflow-hidden rounded-[2rem]">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                src={activeImage}
                alt={copy.styles.imageAlt}
                className="aspect-[4/5] w-full object-cover grayscale"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
