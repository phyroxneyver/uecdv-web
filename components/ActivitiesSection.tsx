"use client";

import { motion } from "framer-motion";
import { Cpu, Languages, Mic2, Music2, Presentation, Sparkles } from "lucide-react";
import { activities } from "@/data/activities";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

const icons = { Sparkles, Music2, Cpu, Languages, Presentation, Mic2 };

export function ActivitiesSection() {
  return (
    <AnimatedSection className="bg-white dark:bg-slate-950">
      <div className="container-x">
        <SectionHeader
          eyebrow="Actividades destacadas"
          title="Aprender también es vivir experiencias"
          description="Las actividades fortalecen la fe, la creatividad, el dominio del inglés, la comunicación y la tecnología aplicada."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, index) => {
            const Icon = icons[activity.icon as keyof typeof icons];
            return (
              <motion.article
                key={activity.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                className="surface-card group p-5 sm:p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow/20 text-brand-blue transition group-hover:bg-brand-yellow dark:text-brand-yellow dark:group-hover:text-brand-blue sm:mb-5 sm:h-14 sm:w-14">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white sm:text-xl">{activity.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:mt-3 sm:text-base">{activity.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
