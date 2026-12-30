"use client";

import { content } from "@/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { useBusiness } from "./business";
import { WhatsAppIcon } from "./icons";

const tones = {
  terracota: "bg-terracota text-white hover:bg-terracota-oscuro",
  ambar: "bg-ambar text-espresso hover:bg-white",
};

export function WhatsAppButton({ tone = "terracota", className = "" }: { tone?: keyof typeof tones; className?: string }) {
  const { typedName } = useBusiness();
  return (
    <a href={whatsappUrl(typedName)} target="_blank" rel="noopener noreferrer" className={`button ${tones[tone]} ${className}`}>
      <WhatsAppIcon className="size-6 shrink-0" />
      {content.cta}
      <span className="sr-only"> (abre WhatsApp)</span>
    </a>
  );
}
