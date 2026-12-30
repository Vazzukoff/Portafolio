import type { TradeId } from "./trades";

export interface CaseStudy {
  id: string;
  name: string;
  summary: string;
  features: readonly string[];
  url: string;
  /** Colores de la marca del cliente para su franja. */
  colors: { bg: string; ink: string };
  /** Nombre base de las capturas en public/images/casos. */
  image: string;
  phoneAlt: string;
  desktopAlt: string;
}

export interface PageContent {
  meta: { title: string; description: string };
  /** Rubro que aparece primero en el celular de muestra. */
  defaultTrade: TradeId;
  audience: string;
  hero: { title: readonly [string, string]; text: string; nameLabel: string; tradeLabel: string };
  method: {
    title: string;
    text: string;
    notes: readonly string[];
    steps: readonly { title: string; text: string }[];
    bubble: string;
    closing: { title: string; text: string };
  };
  cases: { title: string; text: string; items: readonly CaseStudy[] };
  search: {
    title: string;
    text: string;
    question: readonly { text: string; mark?: number }[];
    questionCaption: string;
    answers: readonly { label: string; text: string }[];
    places: readonly { title: string; text: string }[];
    honest: { title: string; text: string };
  };
  faq: { title: string; items: readonly { question: string; answer: string }[] };
  contact: { titleStart: string; fallbackName: string; text: string; about: string };
  cta: string;
  whatsapp: { withName: string; withoutName: string };
}
