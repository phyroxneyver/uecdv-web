"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  centered = true,
  light = false
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className={cn("mx-auto mb-8 max-w-3xl sm:mb-10", centered && "text-center")}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold sm:px-4 sm:text-sm",
            light
              ? "border-white/20 bg-white/10 text-brand-yellow"
              : "border-brand-blue/10 bg-brand-blue/5 text-brand-blue dark:border-white/10 dark:bg-white/10 dark:text-brand-yellow"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-balance text-2xl font-black tracking-tight min-[380px]:text-3xl sm:text-4xl lg:text-5xl",
          light ? "text-white" : "text-slate-950 dark:text-white"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-pretty text-sm leading-7 sm:mt-4 sm:text-lg sm:leading-8",
            light ? "text-white/78" : "text-slate-600 dark:text-slate-300"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
