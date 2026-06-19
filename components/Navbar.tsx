"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState(siteConfig.navLinks[0]?.href ?? "#inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = siteConfig.navLinks
      .map((link) => document.getElementById(link.href.replace("#", "")))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          setActiveHref(`#${visibleEntry.target.id}`);
        }
      },
      {
        root: null,
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.5, 0.8]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b backdrop-blur-2xl transition-all duration-300",
        scrolled
          ? "border-slate-200/80 bg-white/[0.94] shadow-xl shadow-slate-950/5 dark:border-white/10 dark:bg-slate-950/[0.88] dark:shadow-black/20"
          : "border-white/60 bg-white/90 shadow-lg shadow-brand-blue/10 dark:border-white/10 dark:bg-slate-950/[0.82] dark:shadow-black/20"
      )}
    >
      <nav className="container-x flex h-20 items-center justify-between gap-4 lg:h-[5.5rem]" aria-label="Navegación principal">
        <a href="#inicio" className="focus-ring flex min-w-0 items-center gap-3 rounded-2xl" onClick={() => setActiveHref("#inicio")}>
          <Image
            src={siteConfig.logo}
            alt="Logo oficial de la Unidad Educativa Centro de Vida"
            width={64}
            height={64}
            priority
            className="h-12 w-12 shrink-0 object-contain drop-shadow-md sm:h-14 sm:w-14 lg:h-16 lg:w-16"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-black text-brand-blue dark:text-white sm:text-base lg:text-lg">
              Unidad Educativa
            </span>
            <span className="block truncate text-xs font-bold text-slate-700 dark:text-slate-300 sm:text-sm lg:text-[15px]">
              Centro de Vida
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeHref === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={cn(
                  "focus-ring group relative rounded-full px-3.5 py-3 text-[15px] font-extrabold transition xl:px-4 xl:text-base",
                  isActive
                    ? "text-brand-blue dark:text-white"
                    : "text-slate-700 hover:text-brand-blue dark:text-slate-200 dark:hover:text-white"
                )}
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute inset-x-3 bottom-2 h-0.5 origin-left scale-x-0 rounded-full bg-brand-yellow transition-transform duration-300 group-hover:scale-x-100" />
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    className="absolute inset-x-3 bottom-2 h-0.5 rounded-full bg-brand-yellow shadow-[0_0_14px_rgba(252,184,3,0.65)]"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <a
            href="#admisiones"
            onClick={() => setActiveHref("#admisiones")}
            className="focus-ring rounded-full bg-brand-blue px-5 py-3 text-[15px] font-black text-white shadow-lg shadow-brand-blue/25 transition hover:-translate-y-0.5 hover:bg-brand-red"
          >
            Inscripciones
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/[0.95] text-brand-blue shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden"
          >
            <div className="container-x pb-4">
              <div className="rounded-3xl border border-slate-200/80 bg-white/[0.96] p-3 shadow-xl shadow-brand-blue/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/[0.95]">
                {siteConfig.navLinks.map((link) => {
                  const isActive = activeHref === link.href;

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => {
                        setOpen(false);
                        setActiveHref(link.href);
                      }}
                      className={cn(
                        "focus-ring relative block rounded-2xl px-4 py-3 text-base font-extrabold transition",
                        isActive
                          ? "bg-brand-blue/10 text-brand-blue dark:bg-white/10 dark:text-white"
                          : "text-slate-700 hover:bg-brand-blue/5 hover:text-brand-blue dark:text-slate-100 dark:hover:bg-white/10"
                      )}
                    >
                      {link.label}
                      {isActive && <span className="absolute bottom-2 left-4 h-0.5 w-10 rounded-full bg-brand-yellow" />}
                    </a>
                  );
                })}
                <a
                  href="#admisiones"
                  onClick={() => {
                    setOpen(false);
                    setActiveHref("#admisiones");
                  }}
                  className="focus-ring mt-2 block rounded-2xl bg-brand-blue px-4 py-3 text-center font-black text-white transition hover:bg-brand-red"
                >
                  Inscripciones
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
