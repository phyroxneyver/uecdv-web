"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = Omit<HTMLMotionProps<"a">, "children"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "md" | "lg";
  showIcon?: boolean;
};

export function Button({
  className,
  children,
  variant = "primary",
  size = "md",
  showIcon = true,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-brand-yellow text-slate-950 shadow-glow hover:bg-yellow-300 hover:shadow-xl",
    secondary:
      "bg-brand-red text-white shadow-lg shadow-brand-red/20 hover:bg-red-500",
    outline:
      "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20 dark:border-white/20",
    ghost:
      "bg-white text-brand-blue shadow-lg hover:bg-slate-50 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
  };

  const sizes = {
    md: "px-4 py-2.5 text-sm sm:px-5 sm:py-3",
    lg: "px-5 py-3 text-sm sm:px-6 sm:py-4 sm:text-base"
  };

  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "focus-ring inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
      {showIcon && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </motion.a>
  );
}
