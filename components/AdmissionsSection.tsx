"use client";

import { motion } from "framer-motion";
import { CalendarCheck, FileCheck2, MessageCircle, School } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import { AnimatedSection } from "./AnimatedSection";
import { Button } from "./Button";
import { SectionHeader } from "./SectionHeader";

const steps = [
  { title: "Solicita información", icon: MessageCircle },
  { title: "Agenda una visita", icon: CalendarCheck },
  { title: "Presenta los requisitos", icon: FileCheck2 },
  { title: "Confirma la inscripción", icon: School }
];

export function AdmissionsSection() {
  return (
    <AnimatedSection id="admisiones" className="brand-gradient text-white">
      <div className="container-x">
        <SectionHeader
          light
          eyebrow="Admisiones"
          title="Inscripciones abiertas"
          description="Forma parte de una comunidad educativa comprometida con la excelencia académica, los valores cristianos y el desarrollo integral de cada estudiante."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur"
            >
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-yellow text-brand-blue">
                <step.icon className="h-7 w-7" />
              </div>
              <p className="text-sm font-bold text-white/60">Paso {index + 1}</p>
              <h3 className="mt-1 text-xl font-black">{step.title}</h3>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="#contacto" size="lg">Solicitar información</Button>
          <Button href={whatsappLink()} size="lg" variant="outline" target="_blank" rel="noreferrer">
            Contactar por WhatsApp
          </Button>
        </div>
      </div>
    </AnimatedSection>
  );
}
