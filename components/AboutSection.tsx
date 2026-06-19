"use client";

import { motion } from "framer-motion";
import { Award, HandHeart, UsersRound } from "lucide-react";
import Image from "next/image";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

const cards = [
  {
    icon: UsersRound,
    title: "Formación integral",
    text: "Acompañamos el desarrollo académico, emocional, espiritual y social de cada estudiante."
  },
  {
    icon: HandHeart,
    title: "Acompañamiento familiar",
    text: "Creemos en una comunidad educativa cercana, donde la familia tiene un rol esencial."
  },
  {
    icon: Award,
    title: "Excelencia académica",
    text: "Promovemos hábitos de estudio, pensamiento crítico y preparación para el futuro."
  }
];

export function AboutSection() {
  return (
    <AnimatedSection id="nosotros" className="bg-white dark:bg-slate-950">
      <div className="container-x">
        <SectionHeader
          eyebrow="Sobre nosotros"
          title="Una educación con fe, excelencia y propósito"
          description="La Unidad Educativa Centro de Vida nace con el compromiso de formar estudiantes íntegros, capaces de desenvolverse con excelencia académica, valores cristianos y habilidades para los desafíos del presente y del futuro."
        />

        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] bg-brand-blue/10 blur-2xl dark:bg-brand-blue/20" />
            <div className="surface-card relative p-5">
              <div className="relative h-64 overflow-hidden rounded-[1.25rem] sm:h-[430px] sm:rounded-[1.5rem]">
                <Image
                  src="/images/students.jpg"
                  alt="Imagen temporal de comunidad educativa de la institución"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -right-2 -top-3 rounded-2xl bg-brand-yellow px-4 py-3 text-sm font-black text-brand-blue shadow-glow sm:-right-4 sm:-top-4 sm:rounded-3xl sm:px-5 sm:py-4 sm:text-base">
                Vida + Valores
              </div>
            </div>
          </div>

          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1"
          >
            {cards.map((card) => (
              <motion.article
                key={card.title}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -6 }}
                className="surface-card group p-5 sm:p-6"
              >
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white dark:bg-white/10 dark:text-brand-yellow">
                  <card.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white sm:text-xl">{card.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:mt-3 sm:text-base">{card.text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
