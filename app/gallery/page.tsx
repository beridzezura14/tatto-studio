"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../components/LanguageProvider";

const images = [
  "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542727365-19732a80dcfd?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1543248939-ff40856f65d4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542727365-19732a80dcfd?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1543248939-ff40856f65d4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1200&auto=format&fit=crop",
];

export default function GalleryPage() {
  const { copy } = useLanguage();

  return (
    <main className="min-h-screen bg-[#050505] text-[#f5f1ea]">


      <section className="px-6 pb-28 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-6 text-xs uppercase tracking-[0.45em] text-white/35">
              {copy.galleryPage.eyebrow}
            </p>

            <h1 className="text-[16vw] font-black uppercase leading-[0.82] tracking-[-0.1em] md:text-[8vw]">
              {copy.galleryPage.title}
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/55">
              {copy.galleryPage.text}
            </p>
          </div>

          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {images.map((image, index) => (
              <motion.div
                key={`${image}-${index}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: index * 0.05 }}
                className="group mb-5 break-inside-avoid overflow-hidden bg-white/5"
              >
                <img
                  src={image}
                  alt={`${copy.galleryPage.imageAlt} ${index + 1}`}
                  className="w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </main>
  );
}
