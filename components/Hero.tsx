"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, GraduationCap, HeartHandshake, Languages } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

const badges = ["Educación bilingüe", "Principios cristianos", "Inicial, Primaria y Secundaria"];

export function Hero() {
  const heroImages = useMemo(() => siteConfig.heroImages, []);
  const [activeImage, setActiveImage] = useState(0);
  const currentImage = heroImages[activeImage] ?? heroImages[0];

  useEffect(() => {
    if (heroImages.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 5800);

    return () => window.clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section id="inicio" className="relative overflow-hidden pt-24 text-white sm:min-h-screen sm:pt-32 lg:pt-36">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage?.src}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={currentImage?.src ?? "/images/hero-school.jpg"}
              alt=""
              fill
              priority={activeImage === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(26, 67, 149, 0.96) 0%, rgba(18, 48, 112, 0.9) 48%, rgba(6, 16, 39, 0.97) 100%)" }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(252,184,3,0.22),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(211,80,96,0.24),transparent_28%)]" />
        <div className="absolute inset-0 soft-grid opacity-25" />
      </div>

      <div className="absolute -left-28 top-32 h-72 w-72 rounded-full bg-brand-yellow/20 blur-3xl" />
      <div className="absolute -right-32 top-24 h-80 w-80 rounded-full bg-brand-red/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-28 hidden -translate-x-1/2 gap-5 sm:flex">
        {[0, 1, 2, 3, 4].map((dot) => (
          <span key={dot} className="h-4 w-4 rounded-full bg-brand-red/80 shadow-lg" />
        ))}
      </div>

      <div className="container-x relative grid items-center gap-8 pb-10 sm:gap-12 sm:pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:pb-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 flex w-full max-w-full items-start gap-2 rounded-[1.35rem] border border-white/20 bg-white/[0.12] px-4 py-3 text-[0.92rem] font-semibold leading-6 text-white/90 shadow-xl shadow-black/10 backdrop-blur sm:mb-6 sm:inline-flex sm:w-auto sm:items-center sm:rounded-full sm:py-2 sm:text-sm sm:leading-normal"
          >
            <HeartHandshake className="mt-1 h-4 w-4 shrink-0 text-brand-yellow sm:mt-0" />
            {siteConfig.mainPhrase}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05 }}
            className="text-balance text-[2.15rem] font-black leading-[1.06] tracking-tight drop-shadow-sm min-[380px]:text-[2.45rem] sm:text-5xl lg:text-7xl"
          >
            Unidad Educativa <span className="text-brand-yellow">Centro de Vida</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="mt-5 max-w-2xl text-pretty text-base leading-7 text-white/[0.88] sm:mt-6 sm:text-xl sm:leading-8"
          >
            Educación bilingüe y cristocéntrica para formar estudiantes con excelencia,
            valores y propósito.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18 }}
            className="mt-3 max-w-2xl text-pretty text-sm leading-7 text-white/[0.76] sm:mt-4 sm:text-base sm:leading-8"
          >
            Brindamos una formación integral basada en principios cristianos, fortaleciendo el
            aprendizaje académico, el dominio del inglés, la tecnología, la música y la comunicación.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row"
          >
            <Button href="#nosotros" size="lg" className="w-full sm:w-auto">Conoce nuestra propuesta</Button>
            <Button href="#contacto" size="lg" variant="outline" className="w-full sm:w-auto">Solicitar información</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34 }}
            className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3"
          >
            {badges.map((badge) => (
              <span key={badge} className="max-w-full rounded-full border border-white/15 bg-white/[0.12] px-3 py-2 text-xs font-semibold leading-5 text-white/[0.88] shadow-lg shadow-black/10 backdrop-blur sm:px-4 sm:text-sm">
                {badge}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16 }}
          className="relative mx-auto mt-2 w-full max-w-[430px] sm:mt-0 sm:max-w-xl lg:max-w-none"
        >
          <div className="absolute -left-6 top-8 z-20 hidden rounded-3xl border border-white/20 bg-white/[0.14] p-4 shadow-2xl backdrop-blur-xl sm:block">
            <BookOpen className="mb-2 h-6 w-6 text-brand-yellow" />
            <p className="text-sm font-bold">Excelencia académica</p>
          </div>
          <div className="absolute -right-3 bottom-10 z-20 hidden rounded-3xl border border-white/20 bg-white/[0.14] p-4 shadow-2xl backdrop-blur-xl sm:block">
            <Languages className="mb-2 h-6 w-6 text-brand-yellow" />
            <p className="text-sm font-bold">Inglés progresivo</p>
          </div>

          <div className="relative rounded-[1.4rem] border border-white/20 bg-white/[0.12] p-2 shadow-2xl backdrop-blur-xl sm:rounded-[2rem] sm:p-3">
            <div className="relative h-[250px] overflow-hidden rounded-[1.1rem] min-[390px]:h-[285px] sm:h-[420px] sm:rounded-[1.45rem] lg:h-[520px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`card-${currentImage?.src}`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentImage?.src ?? "/images/hero-school.jpg"}
                    alt={currentImage?.alt ?? "Imagen institucional temporal de estudiantes y educación"}
                    fill
                    priority={activeImage === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/[0.76] via-transparent to-transparent" />

              {heroImages.length > 1 && (
                <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-2 backdrop-blur sm:bottom-4">
                  {heroImages.map((image, index) => (
                    <button
                      key={image.src}
                      type="button"
                      aria-label={`Ver imagen ${index + 1} del hero`}
                      onClick={() => setActiveImage(index)}
                      className={cn(
                        "h-2.5 rounded-full transition-all",
                        activeImage === index ? "w-7 bg-brand-yellow sm:w-8" : "w-2.5 bg-white/[0.65] hover:bg-white"
                      )}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/[0.92] p-3 shadow-glow dark:bg-slate-950/90 sm:h-36 sm:w-36 sm:p-4 lg:h-44 lg:w-44"
          >
            <Image
              src={siteConfig.logo}
              alt="Logo oficial de la Unidad Educativa Centro de Vida"
              width={150}
              height={150}
              className="h-full w-full object-contain"
            />
          </motion.div>

          <div className="absolute right-6 top-8 hidden rounded-full bg-brand-yellow p-3 text-brand-blue shadow-glow sm:block">
            <GraduationCap className="h-7 w-7" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
