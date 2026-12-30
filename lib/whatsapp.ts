import { content } from "@/content";
import { site } from "@/content/site";

/** Enlace que abre WhatsApp con el mensaje ya escrito, con el nombre del negocio si lo dieron. */
export function whatsappUrl(businessName = "") {
  const name = businessName.trim();
  const message = name ? content.whatsapp.withName.replace("{nombre}", () => name) : content.whatsapp.withoutName;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
