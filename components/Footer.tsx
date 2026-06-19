import Image from "next/image";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="container-x py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Image
              src={siteConfig.logo}
              alt="Logo oficial de la Unidad Educativa Centro de Vida"
              width={84}
              height={84}
              className="h-20 w-20 object-contain"
            />
            <h2 className="mt-5 text-2xl font-black">{siteConfig.name}</h2>
            <p className="mt-3 max-w-sm leading-7 text-white/70">{siteConfig.alternativePhrase}</p>
          </div>

          <div>
            <h3 className="font-black text-brand-yellow">Links rápidos</h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a className="text-white/70 transition hover:text-brand-yellow" href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-black text-brand-yellow">Niveles y pilares</h3>
            <ul className="mt-4 space-y-3 text-white/70">
              <li>Inicial</li>
              <li>Primaria</li>
              <li>Secundaria</li>
              <li>Valores, inglés, tecnología, música y comunicación</li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-brand-yellow">Dirección</h3>
            <p className="mt-4 leading-7 text-white/70">{siteConfig.address}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {siteConfig.socials.map((social) => (
                <a key={social.label} href={social.href} className="rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-white/70 transition hover:border-brand-yellow hover:text-brand-yellow">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/55">
          © 2026 Unidad Educativa Centro de Vida. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
