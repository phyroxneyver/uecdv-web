"use client";

import { motion } from "framer-motion";
import { BookOpenCheck, HeartHandshake, Layers3, Languages } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

const stats = [
  { value: "3", label: "niveles educativos", icon: Layers3 },
  { value: "5", label: "pilares institucionales", icon: BookOpenCheck },
  { value: "Sí", label: "educación bilingüe", icon: Languages },
  { value: "Fe", label: "formación con valores cristianos", icon: HeartHandshake }
];

export function StatsSection() {
  return (
    <AnimatedSection className="brand-gradient py-14 text-white sm:py-20">
      <div className="container-x">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.article
              key={stat.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="rounded-3xl border border-white/15 bg-white/10 p-5 text-center backdrop-blur sm:p-6"
            >
              <stat.icon className="mx-auto mb-4 h-8 w-8 text-brand-yellow" />
              <p className="text-3xl font-black sm:text-4xl">{stat.value}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white/72">{stat.label}</p>
            </motion.article>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-7 text-white/70">
          Estos datos no inventan cantidades de estudiantes, años de experiencia ni certificaciones. Puedes actualizar estadísticas reales más adelante en el componente StatsSection.
        </p>
      </div>
    </AnimatedSection>
  );
}
