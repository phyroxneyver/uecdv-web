"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Languages, Laptop, MessagesSquare, Music2 } from "lucide-react";
import { pillars } from "@/data/pillars";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

const icons = { HeartHandshake, Languages, Laptop, Music2, MessagesSquare };

export function PillarsSection() {
  return (
    <AnimatedSection id="pilares" className="relative bg-white dark:bg-slate-950">
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-slate-50 to-transparent dark:from-slate-900/60" />
      <div className="container-x relative">
        <SectionHeader
          eyebrow="Pilares institucionales"
          title="Formación integral con identidad"
          description="Cinco pilares orientan nuestra propuesta educativa: valores cristianos, inglés, tecnología, música y comunicación."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((pillar, index) => {
            const Icon = icons[pillar.icon as keyof typeof icons];
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={{ y: -8 }}
                className="surface-card group relative overflow-hidden p-6"
              >
                <div className="absolute right-4 top-4 h-8 w-8 rounded-full bg-brand-red/15" />
                <div className="absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-brand-yellow/10 transition group-hover:scale-125" />
                <div className="relative mb-6 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-blue text-white shadow-lg transition group-hover:bg-brand-yellow group-hover:text-brand-blue">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="relative text-lg font-black text-slate-950 dark:text-white">{pillar.title}</h3>
                <p className="relative mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{pillar.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
