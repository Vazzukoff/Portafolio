/**
 * Datos de tu oferta. Cambia un valor aquí y se actualiza en toda la página.
 * Los campos en `null` todavía no están confirmados: la web muestra un texto
 * genérico hasta que les pongas un valor.
 */
interface Offer {
  /** Medios de pago que acepta la web, en el orden en que se muestran. */
  paymentOptions: readonly string[];
  /** Días máximos desde que el restaurante envía su carta y fotos hasta publicar. */
  deliveryDays: number;
  /** Duración del diagnóstico gratis. */
  diagnosisMinutes: number;
  /** Rondas de revisiones incluidas, por ejemplo 2. */
  revisionRounds: number | null;
  /** Cuánto dura el soporte después de publicar, por ejemplo '30 días'. */
  supportPeriod: string | null;
  /** Costo aproximado de dominio y hosting, por ejemplo 'unos S/ 150 al año'. */
  domainHostingCost: string | null;
}

export const offer: Offer = {
  paymentOptions: ['Yape', 'Plin', 'tarjeta'],
  deliveryDays: 7,
  diagnosisMinutes: 15,
  revisionRounds: null,
  supportPeriod: null,
  domainHostingCost: null,
};

/** "Yape, Plin o tarjeta" */
export const paymentMethodsText = new Intl.ListFormat('es', { type: 'disjunction' }).format(offer.paymentOptions);

/** Etiquetas con mayúscula inicial para botones: "Yape", "Plin", "Tarjeta". */
export const paymentLabels = offer.paymentOptions.map((option) => option.charAt(0).toUpperCase() + option.slice(1));

const rounds = offer.revisionRounds;

export const revisionsText = {
  /** Para etiquetas cortas. */
  badge: rounds ? `${rounds} ${rounds === 1 ? 'ronda' : 'rondas'} de cambios` : 'Revisiones incluidas',
  /** Para la lista de lo que incluye. */
  item: rounds ? `${rounds} ${rounds === 1 ? 'ronda' : 'rondas'} de revisiones` : 'Revisiones del diseño incluidas',
};

/** " durante 30 días" o nada. */
export const supportPeriodText = offer.supportPeriod ? ` durante ${offer.supportPeriod}` : '';

/** " (unos S/ 150 al año)" o nada. */
export const domainCostText = offer.domainHostingCost ? ` (${offer.domainHostingCost})` : '';
