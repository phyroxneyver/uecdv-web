"use client";

import useEmblaCarousel from "embla-carousel-react";
import { Quote, Star } from "lucide-react";
import { useCallback } from "react";
import { testimonials } from "@/data/testimonials";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <AnimatedSection className="bg-slate-50 dark:bg-slate-900/60">
      <div className="container-x">
        <SectionHeader
          eyebrow="Testimonios"
          title="Voces de la comunidad educativa"
          description="Textos institucionales de ejemplo preparados para reemplazarse por testimonios reales cuando la institución los autorice."
        />
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial) => (
              <div key={testimonial.role} className="min-w-0 flex-[0_0_100%] px-2 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                <article className="surface-card h-full p-7">
                  <Quote className="h-9 w-9 text-brand-red" />
                  <div className="mt-4 flex gap-1 text-brand-yellow" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 leading-8 text-slate-700 dark:text-slate-200">“{testimonial.quote}”</p>
                  <p className="mt-6 font-black text-brand-blue dark:text-brand-yellow">{testimonial.role}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={scrollPrev} className="focus-ring rounded-full border border-slate-200 px-5 py-3 font-bold text-brand-blue dark:border-white/10 dark:text-white" type="button">
            Anterior
          </button>
          <button onClick={scrollNext} className="focus-ring rounded-full bg-brand-blue px-5 py-3 font-bold text-white" type="button">
            Siguiente
          </button>
        </div>
      </div>
    </AnimatedSection>
  );
}
