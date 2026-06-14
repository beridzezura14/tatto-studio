"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { copy } = useLanguage();
  const faqs = copy.faq.items;

  return (
    <section className="relative bg-[#050505] px-6 py-28 text-[#f5f1ea] md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-white/35">
            {copy.faq.eyebrow}
          </p>

          <h2 className="text-6xl font-black uppercase leading-[0.85] tracking-[-0.08em] md:text-8xl">
            {copy.faq.title}
          </h2>
        </div>

        <div className="border-t border-white/10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="border-b border-white/10">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-8 py-8 text-left"
                >
                  <div className="flex items-center gap-8">
                    <span className="text-xs uppercase tracking-[0.35em] text-white/30">
                      0{index + 1}
                    </span>

                    <span className="text-2xl font-black uppercase tracking-[-0.04em] md:text-4xl">
                      {faq.question}
                    </span>
                  </div>

                  <span className="text-3xl text-white/35">
                    {isOpen ? "-" : "+"}
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 pl-16 text-base leading-8 text-white/50 md:pl-24">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
