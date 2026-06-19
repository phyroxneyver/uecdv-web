"use client";

import { motion } from "framer-motion";
import { Blocks, BookOpenCheck, CheckCircle2, GraduationCap } from "lucide-react";
import Image from "next/image";
import { levels } from "@/data/levels";
import { AnimatedSection } from "./AnimatedSection";
import { Button } from "./Button";
import { SectionHeader } from "./SectionHeader";

const icons = { Blocks, BookOpenCheck, GraduationCap };

export function LevelsSection() {
  return (
    <AnimatedSection id="niveles" className="bg-slate-50 dark:bg-slate-900/60">
      <div className="container-x">
        <SectionHeader
          eyebrow="Niveles educativos"
          title="Acompañamos cada etapa de crecimiento"
          description="Inicial, Primaria y Secundaria trabajan de forma articulada para formar estudiantes con bases sólidas, valores y visión de futuro."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {levels.map((level, index) => {
            const Icon = icons[level.icon as keyof typeof icons];
            return (
              <motion.article
                key={level.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="surface-card group overflow-hidden"
              >
                <div className="relative h-44 overflow-hidden sm:h-56">
                  <Image
                    src={level.image}
                    alt={`Imagen temporal del nivel ${level.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/75 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-blue shadow-lg sm:bottom-5 sm:left-5 sm:h-14 sm:w-14">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-black text-slate-950 dark:text-white sm:text-2xl">{level.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:mt-3 sm:text-base">{level.description}</p>
                  <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                    {level.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Button href="#contacto" variant="ghost" className="mt-6 w-full" showIcon>
                    Ver más
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
