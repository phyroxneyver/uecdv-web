import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/data/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function whatsappLink() {
  const number = siteConfig.whatsapp.number.replace(/\D/g, "");
  const message = encodeURIComponent(siteConfig.whatsapp.message);

  if (!number) return "#contacto";

  return `https://wa.me/${number}?text=${message}`;
}
