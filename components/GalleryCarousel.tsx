"use client";

import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { gallery } from "@/data/gallery";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

export function GalleryCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  return (
    <AnimatedSection id="galeria" className="bg-slate-50 dark:bg-slate-900/60">
      <div className="container-x">
        <SectionHeader
          eyebrow="Galería"
          title="Vida institucional en imágenes"
          description="Esta galería está preparada para reemplazar fácilmente las imágenes temporales por fotografías reales de aulas, estudiantes, actividades, música, tecnología y comunidad educativa."
        />

        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden rounded-[1.4rem] sm:rounded-[2rem]">
            <div className="flex touch-pan-y">
              {gallery.map((item) => (
                <div key={item.title} className="min-w-0 flex-[0_0_100%] px-2 md:flex-[0_0_70%] lg:flex-[0_0_48%]">
                  <article className="surface-card overflow-hidden">
                    <div className="relative h-[260px] sm:h-[440px]">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/78 via-slate-950/15 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white sm:p-6">
                        <span className="rounded-full bg-brand-yellow px-3 py-1 text-xs font-black text-brand-blue">
                          {item.category}
                        </span>
                        <h3 className="mt-3 text-xl font-black sm:mt-4 sm:text-2xl">{item.title}</h3>
                        <p className="mt-2 text-sm text-white/78 sm:text-base">{item.description}</p>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Imagen anterior"
              onClick={scrollPrev}
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-blue shadow-sm transition hover:bg-brand-blue hover:text-white dark:border-white/10 dark:bg-white/10 dark:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2" aria-label="Indicadores del carrusel">
              <AnimatePresence initial={false}>
                {gallery.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    aria-label={`Ir a imagen ${index + 1}: ${item.title}`}
                    onClick={() => scrollTo(index)}
                    className="focus-ring rounded-full p-1"
                  >
                    <motion.span
                      animate={{ width: selectedIndex === index ? 28 : 9 }}
                      className={`block h-2 rounded-full ${selectedIndex === index ? "bg-brand-blue dark:bg-brand-yellow" : "bg-slate-300 dark:bg-white/20"}`}
                    />
                  </button>
                ))}
              </AnimatePresence>
            </div>

            <button
              type="button"
              aria-label="Imagen siguiente"
              onClick={scrollNext}
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-blue shadow-sm transition hover:bg-brand-blue hover:text-white dark:border-white/10 dark:bg-white/10 dark:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
