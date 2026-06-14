"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

const ease = [0.16, 1, 0.3, 1] as const;

const workImages = [
  {
    img: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=1200&auto=format&fit=crop",
  },
  {
    img: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    img: "https://images.unsplash.com/photo-1586243287039-23f4c8e2e7ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHRhdHRvb3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    img: "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function SelectedWork() {
  const { copy } = useLanguage();
  const works = copy.work.items.map((item, index) => ({
    ...item,
    img: workImages[index].img,
  }));

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#050505] px-6 py-28 text-[#f5f1ea] md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* TITLE */}
        <div className="mb-20">
          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-white/35">
            {copy.work.eyebrow}
          </p>

          <h2 className="max-w-4xl text-4xl md:text-6xl font-black uppercase leading-[0.85] tracking-[-0.08em] md:text-8xl">
            {copy.work.title}
          </h2>
        </div>

        {/* BIG IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease }}
          className="ml-auto max-w-5xl"
        >
          <WorkImage
            img={works[0].img}
            title={works[0].title}
            type={works[0].type}
            className="aspect-[16/9]"
          />
        </motion.div>

        {/* SMALL TEXT */}
        <div className="mt-10 grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <p className="text-xs uppercase tracking-[0.35em] text-white/30">
            {copy.work.meta}
          </p>

          <p className="max-w-xl text-base leading-8 text-white/55">
            {copy.work.text}
          </p>
        </div>

        {/* SMALL + VERTICAL IMAGE */}
        <div className="mt-28 grid items-start gap-8 md:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1, ease }}
            className="md:pt-24"
          >
            <WorkImage
              img={works[1].img}
              title={works[1].title}
              type={works[1].type}
              className="aspect-[4/3]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 90 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="ml-auto w-full max-w-xl"
          >
            <WorkImage
              img={works[2].img}
              title={works[2].title}
              type={works[2].type}
              className="aspect-[3/4]"
            />
          </motion.div>
        </div>

        {/* WIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease }}
          className="mt-28"
        >
          <WorkImage
            img={works[3].img}
            title={works[3].title}
            type={works[3].type}
            className="aspect-[21/9]"
          />
        </motion.div>
      </div>
    </section>
  );
}

type WorkImageProps = {
  img: string;
  title: string;
  type: string;
  className?: string;
};

function WorkImage({ img, title, type, className = "" }: WorkImageProps) {
  return (
    <div className={`group relative overflow-hidden bg-white/5 ${className}`}>
      <img
        src={img}
        alt={title}
        className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

      <div className="absolute bottom-6 left-6">
        <p className="text-[10px] uppercase tracking-[0.35em] text-white/40">
          {type}
        </p>

        <h3 className="mt-2 text-2xl font-black uppercase tracking-[-0.04em]">
          {title}
        </h3>
      </div>
    </div>
  );
}
