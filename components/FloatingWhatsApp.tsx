"use client";

import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/utils";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
      className="focus-ring fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white shadow-2xl shadow-brand-red/30 transition hover:-translate-y-1 hover:bg-brand-blue sm:h-16 sm:w-16"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
