"use client";

import { motion } from "framer-motion";
import { Cross, HandHeart, Heart, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

const values = [
  { title: "Fe", icon: Cross },
  { title: "Amor", icon: Heart },
  { title: "Servicio", icon: HandHeart },
  { title: "Propósito", icon: Sparkles },
  { title: "Responsabilidad", icon: ShieldCheck }
];

export function ChristCenteredSection() {
  return (
    <AnimatedSection className="bg-white dark:bg-slate-950">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[1.5rem] bg-brand-blue/5 dark:bg-white/[0.05] sm:rounded-[2rem] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-60 sm:min-h-80">
            <Image
              src="/images/christ-centered.jpg"
              alt="Imagen temporal de educación cristocéntrica"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 to-transparent" />
          </div>
          <div className="p-6 sm:p-10 lg:p-14">
            <SectionHeader
              centered={false}
              eyebrow="Identidad espiritual"
              title="Educación cristocéntrica"
              description="Creemos que la educación debe formar no solo la mente, sino también el corazón. Por eso, nuestra enseñanza se fundamenta en principios cristianos que fortalecen la identidad, el carácter y el propósito de cada estudiante."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-950/60 sm:rounded-3xl sm:p-5"
                >
                  <value.icon className="mb-3 h-7 w-7 text-brand-yellow" />
                  <h3 className="font-black text-slate-950 dark:text-white">{value.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
