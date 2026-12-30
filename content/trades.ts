/**
 * Rubros del celular de muestra. Cada uno tiene su propio color, letra y dibujo
 * para que se note que ninguna web sale de una plantilla.
 */
export type TradeId = "tienda" | "salon" | "restaurante" | "educacion" | "taller" | "salud";

export interface Trade {
  id: TradeId;
  label: string;
  /** Frase bajo el nombre del negocio. */
  line: string;
  button: string;
  sections: readonly [string, string, string];
  /** Letra del nombre: "serif" usa Fraunces y "sans" usa Figtree. */
  face: "serif" | "sans";
  colors: { bg: string; ink: string; accent: string; onAccent: string; soft: string };
}

export const trades: readonly Trade[] = [
  {
    id: "tienda",
    label: "Tienda",
    line: "Mira lo que tenemos y pídelo por WhatsApp.",
    button: "Ver productos",
    sections: ["Novedades", "Catálogo", "Cómo comprar"],
    face: "sans",
    colors: { bg: "#FFD54A", ink: "#1C2A66", accent: "#1C2A66", onAccent: "#FFFFFF", soft: "#FFF0BD" },
  },
  {
    id: "salon",
    label: "Salón",
    line: "Elige tu servicio y reserva por WhatsApp.",
    button: "Reservar cita",
    sections: ["Corte y peinado", "Color", "Uñas"],
    face: "serif",
    colors: { bg: "#F7C6D3", ink: "#571234", accent: "#A81F56", onAccent: "#FFFFFF", soft: "#FCE6EC" },
  },
  {
    id: "restaurante",
    label: "Restaurante",
    line: "Mira la carta y pide por WhatsApp.",
    button: "Ver la carta",
    sections: ["Entradas", "Platos de fondo", "Postres"],
    face: "serif",
    colors: { bg: "#1F5B3D", ink: "#FFF4DA", accent: "#FFC24B", onAccent: "#3A2300", soft: "#E2EFE4" },
  },
  {
    id: "educacion",
    label: "Educación",
    line: "Conócenos y agenda una visita.",
    button: "Agendar visita",
    sections: ["Programas", "Nuestros espacios", "Horarios"],
    face: "sans",
    colors: { bg: "#BDE2FF", ink: "#12355A", accent: "#C9371A", onAccent: "#FFFFFF", soft: "#E6F4FF" },
  },
  {
    id: "taller",
    label: "Taller",
    line: "Cuéntanos qué falla y te cotizamos.",
    button: "Pedir cotización",
    sections: ["Diagnóstico", "Reparación", "Mantenimiento"],
    face: "sans",
    colors: { bg: "#24405C", ink: "#FFFFFF", accent: "#FF9A2E", onAccent: "#2B1700", soft: "#E3EAF1" },
  },
  {
    id: "salud",
    label: "Salud",
    line: "Conoce al equipo y agenda tu consulta.",
    button: "Agendar consulta",
    sections: ["Especialidades", "Nuestro equipo", "Horarios"],
    face: "serif",
    colors: { bg: "#CFEDE4", ink: "#0C4641", accent: "#0D6F64", onAccent: "#FFFFFF", soft: "#E8F6F2" },
  },
];
