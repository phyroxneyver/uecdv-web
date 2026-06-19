"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { siteConfig } from "@/data/site";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <AnimatedSection id="contacto" className="bg-white dark:bg-slate-950">
      <div className="container-x">
        <SectionHeader
          eyebrow="Contacto"
          title="Solicita información"
          description="Este formulario no envía datos todavía. Queda preparado para conectarse más adelante con una API de Next.js, WhatsApp, Email, Google Forms o un servicio externo."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <form onSubmit={handleSubmit} className="surface-card p-5 sm:p-7" aria-label="Formulario de contacto">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Nombre completo</span>
                <input required name="nombre" className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-white/10 dark:bg-slate-900 dark:text-white" placeholder="Escribe tu nombre" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Teléfono</span>
                <input required name="telefono" type="tel" className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-white/10 dark:bg-slate-900 dark:text-white" placeholder="Ej. 70000000" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Correo electrónico</span>
                <input name="correo" type="email" className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-white/10 dark:bg-slate-900 dark:text-white" placeholder="correo@ejemplo.com" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Nivel de interés</span>
                <select required name="nivel" className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-white/10 dark:bg-slate-900 dark:text-white">
                  <option value="">Selecciona un nivel</option>
                  <option>Inicial</option>
                  <option>Primaria</option>
                  <option>Secundaria</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Mensaje</span>
                <textarea required name="mensaje" rows={5} className="focus-ring w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-white/10 dark:bg-slate-900 dark:text-white" placeholder="Cuéntanos qué información necesitas" />
              </label>
            </div>
            <button type="submit" className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-4 font-black text-white shadow-lg shadow-brand-blue/20 transition hover:-translate-y-0.5 hover:bg-brand-red sm:w-auto">
              <Send className="h-4 w-4" />
              Enviar solicitud
            </button>
            {sent && (
              <p className="mt-4 rounded-2xl border border-brand-yellow/30 bg-brand-yellow/10 p-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
                Solicitud preparada. Para envío real, conecta este formulario con una API, WhatsApp, Email o Google Forms.
              </p>
            )}
          </form>

          <aside className="surface-card p-6 sm:p-7">
            <h3 className="text-2xl font-black text-slate-950 dark:text-white">Información de contacto</h3>
            <div className="mt-6 space-y-5">
              <div className="flex gap-4">
                <MapPin className="h-6 w-6 shrink-0 text-brand-red" />
                <p className="leading-7 text-slate-600 dark:text-slate-300">{siteConfig.address}</p>
              </div>
              <div className="flex gap-4">
                <Phone className="h-6 w-6 shrink-0 text-brand-red" />
                <p className="leading-7 text-slate-600 dark:text-slate-300">WhatsApp editable en data/site.ts</p>
              </div>
              <div className="flex gap-4">
                <Mail className="h-6 w-6 shrink-0 text-brand-red" />
                <p className="leading-7 text-slate-600 dark:text-slate-300">{siteConfig.email}</p>
              </div>
            </div>
            <div className="mt-8 rounded-3xl bg-brand-blue/5 p-5 dark:bg-white/5">
              <p className="text-sm font-bold uppercase tracking-wide text-brand-blue dark:text-brand-yellow">Horarios de atención</p>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{siteConfig.schedule}</p>
            </div>
          </aside>
        </div>
      </div>
    </AnimatedSection>
  );
}
