import { MapPinned, Navigation } from "lucide-react";
import { siteConfig } from "@/data/site";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

const mapSrc = siteConfig.mapsEmbed;

export function LocationSection() {
  return (
    <AnimatedSection className="bg-slate-50 dark:bg-slate-900/60">
      <div className="container-x">
        <SectionHeader
          eyebrow="Ubicación"
          title="Estamos en Cochabamba"
          description={`${siteConfig.mapsPlaceName} · ${siteConfig.address}`}
        />
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <article className="surface-card p-7">
            <MapPinned className="h-10 w-10 text-brand-red" />
            <h3 className="mt-5 text-2xl font-black text-slate-950 dark:text-white">Dirección exacta</h3>
            <p className="mt-3 text-lg font-bold text-brand-blue dark:text-brand-yellow">
              {siteConfig.mapsPlaceName}
            </p>
            <p className="mt-2 leading-8 text-slate-600 dark:text-slate-300">{siteConfig.address}</p>
            <a
              href={siteConfig.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="focus-ring mt-6 inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-3 font-bold text-white transition hover:bg-brand-red"
            >
              <Navigation className="h-4 w-4" />
              Cómo llegar
            </a>
          </article>
          <div className="surface-card overflow-hidden p-2">
            <iframe
              title="Mapa de ubicación de la Unidad Educativa Centro de Vida"
              src={mapSrc}
              className="h-[360px] w-full rounded-[1.35rem] border-0 sm:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
