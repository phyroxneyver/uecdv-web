"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Globe2, Languages, MessageCircle } from "lucide-react";
import Image from "next/image";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

const points = [
  "Inglés desde etapas tempranas",
  "Actividades comunicativas",
  "Vocabulario aplicado",
  "Desarrollo de confianza al hablar",
  "Preparación para nuevos retos académicos"
];

export function BilingualSection() {
  return (
    <AnimatedSection className="bg-slate-50 dark:bg-slate-900/60">
      <div className="container-x grid items-center gap-8 sm:gap-10 lg:grid-cols-2">
        <div>
          <SectionHeader
            centered={false}
            eyebrow="Educación bilingüe"
            title="Educación bilingüe para un mundo global"
            description="El aprendizaje del inglés abre puertas a nuevas oportunidades. En Centro de Vida fortalecemos esta competencia desde los primeros niveles, integrándola de manera práctica, natural y progresiva."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <div key={point} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 sm:p-4 sm:text-base">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-yellow" />
                {point}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative h-[280px] overflow-hidden rounded-[1.5rem] shadow-soft sm:h-[420px] sm:rounded-[2rem]">
            <Image
              src="/images/bilingual.jpg"
              alt="Imagen temporal de educación bilingüe"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/70 to-transparent" />
          </div>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-2 top-5 rounded-2xl bg-white p-4 shadow-soft dark:bg-slate-950 sm:-left-3 sm:top-8 sm:rounded-3xl sm:p-5"
          >
            <Languages className="h-7 w-7 text-brand-blue dark:text-brand-yellow" />
            <p className="mt-2 text-sm font-black">Comunicación</p>
          </motion.div>
          <div className="absolute right-3 top-1/2 rounded-2xl bg-brand-yellow p-4 text-brand-blue shadow-glow sm:right-4 sm:rounded-3xl sm:p-5">
            <Globe2 className="h-8 w-8" />
          </div>
          <div className="absolute bottom-4 left-5 rounded-2xl bg-brand-red p-4 text-white shadow-xl sm:bottom-6 sm:left-8 sm:rounded-3xl sm:p-5">
            <MessageCircle className="h-7 w-7" />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
