"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/data/faq";
import { cn } from "@/lib/utils";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

export function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <AnimatedSection className="bg-white dark:bg-slate-950">
      <div className="container-x max-w-4xl">
        <SectionHeader
          eyebrow="Preguntas frecuentes"
          title="Información rápida para familias"
          description="Respuestas claras sobre niveles, ubicación, propuesta bilingüe y educación cristocéntrica."
        />
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <article key={faq.question} className="surface-card overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="focus-ring flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-black text-slate-950 dark:text-white">{faq.question}</span>
                  <ChevronDown className={cn("h-5 w-5 shrink-0 text-brand-blue transition dark:text-brand-yellow", isOpen && "rotate-180")} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-5 pb-5 leading-8 text-slate-600 dark:text-slate-300">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
