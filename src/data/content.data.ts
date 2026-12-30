import type { IconType } from 'react-icons';
import {
  HiOutlineBolt,
  HiOutlineBookOpen,
  HiOutlineChatBubbleOvalLeft,
  HiOutlineCreditCard,
  HiOutlineHeart,
  HiOutlineMagnifyingGlass,
  HiOutlinePencilSquare,
  HiOutlinePhoto,
  HiOutlineReceiptPercent,
} from 'react-icons/hi2';
import {
  domainCostText,
  offer,
  paymentMethodsText,
  revisionsText,
  supportPeriodText,
} from '@/data/offer.data';

export interface Feature {
  icon: IconType;
  title: string;
  text: string;
  featured?: boolean;
}

export interface Step {
  title: string;
  badge: string;
  text: string;
  tone: 'salvia' | 'arena' | 'oscuro';
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Situation {
  label: string;
  message: string;
}

/** Pruebas cortas debajo del botón principal del Hero. */
export const heroProofs = [
  `Lista en máximo ${offer.deliveryDays} días`,
  'Editas tu carta tú mismo',
  'Revisiones incluidas',
];

/** ¿Te suena familiar? */
export const pains: Feature[] = [
  {
    icon: HiOutlineMagnifyingGlass,
    title: 'Te buscan en Google y no apareces',
    text: 'Y ese cliente termina pidiendo en el restaurante de al lado.',
  },
  {
    icon: HiOutlinePhoto,
    title: 'Tu carta es una foto en WhatsApp',
    text: 'Y respondes precios uno por uno justo en la hora de más trabajo.',
  },
  {
    icon: HiOutlineChatBubbleOvalLeft,
    title: 'Los pedidos se pierden en el chat',
    text: 'Entre audios, capturas y “ya te yapeo”, se escapan ventas.',
  },
  {
    icon: HiOutlineReceiptPercent,
    title: 'Las apps de delivery se quedan con una parte de cada venta',
    text: 'Y el cliente termina siendo de la app, no tuyo.',
  },
];

/** Lo que obtienes */
export const benefits: Feature[] = [
  {
    icon: HiOutlineBookOpen,
    title: 'Tu carta, bonita y siempre al día',
    text: 'Fotos, precios y descripciones que se ven perfectas en cualquier celular. Adiós a la foto borrosa.',
  },
  {
    icon: HiOutlineCreditCard,
    title: 'Pedidos que llegan pagados',
    text: `Tus clientes arman su pedido y pagan con ${paymentMethodsText}. Tú solo preparas y despachas.`,
    featured: true,
  },
  {
    icon: HiOutlinePencilSquare,
    title: 'Tú tienes el control',
    text: 'Cambia platos, precios o el menú del día desde un panel sencillo, sin depender de nadie.',
  },
  {
    icon: HiOutlineMagnifyingGlass,
    title: 'Te encuentran en Google',
    text: 'Preparada para aparecer cuando alguien busca dónde comer cerca de ti.',
  },
  {
    icon: HiOutlineBolt,
    title: 'Rápida en cualquier celular',
    text: 'Si una web tarda en cargar, el cliente se va. La tuya abre rápido incluso con datos móviles.',
  },
  {
    icon: HiOutlineHeart,
    title: 'No te dejo solo después',
    text: `Soporte después de publicar para ajustes y dudas${supportPeriodText}.`,
  },
];

/** Cómo trabajamos */
export const steps: Step[] = [
  {
    title: 'Diagnóstico',
    badge: `Gratis · ${offer.diagnosisMinutes} min`,
    text: 'Me cuentas cómo vendes hoy y te digo qué le conviene a tu restaurante. Sin compromiso.',
    tone: 'salvia',
  },
  {
    title: 'Cotización',
    badge: 'A tu medida',
    text: 'Te envío una propuesta clara: qué incluye, cuánto cuesta y cuándo estará lista.',
    tone: 'arena',
  },
  {
    title: 'Diseño y revisiones',
    badge: revisionsText.badge,
    text: 'Me envías tu carta y tus fotos. Te muestro el diseño y lo ajustamos a tu gusto.',
    tone: 'arena',
  },
  {
    title: '¡En línea!',
    badge: `Máximo ${offer.deliveryDays} días`,
    text: 'Publico tu web, lista para recibir pedidos pagados, y te dejo el panel para editar tu carta.',
    tone: 'oscuro',
  },
];

/** Qué incluye */
export const includes = [
  'Diseño con el estilo de tu restaurante',
  'Carta digital con fotos y precios',
  'Carrito de compras',
  `Pago online con ${paymentMethodsText}`,
  'Panel para editar tu carta',
  'Adaptada a celular, tablet y computadora',
  'Preparada para aparecer en Google',
  'Configuración del dominio y publicación',
  revisionsText.item,
  'Soporte después de publicar',
];

export const notIncluded = `El dominio y el hosting se pagan aparte${domainCostText}. Yo me encargo de configurarlos.`;

/** Preguntas frecuentes: responden las dudas que frenan la decisión. */
export const faqs: Faq[] = [
  {
    question: '¿Cuánto cuesta mi página?',
    answer: `Depende de lo que necesite tu restaurante. Después del diagnóstico gratis de ${offer.diagnosisMinutes} minutos te envío una cotización con todo detallado.`,
  },
  {
    question: '¿En cuánto tiempo estará lista?',
    answer: `En máximo ${offer.deliveryDays} días desde que me envías tu carta y tus fotos.`,
  },
  {
    question: 'No sé nada de tecnología, ¿igual puedo tener mi web?',
    answer: 'Claro. Yo me encargo de toda la parte técnica. Tú solo me envías tu carta y tus fotos, y revisas el diseño.',
  },
  {
    question: '¿Cómo recibo los pedidos y el dinero?',
    answer: `Tus clientes pagan en la web con ${paymentMethodsText}, y tú recibes el pedido ya pagado.`,
  },
  {
    question: '¿Puedo cambiar platos y precios yo mismo?',
    answer: 'Sí. Tu web incluye un panel sencillo para editar tu carta cuando quieras, sin depender de mí.',
  },
  {
    question: '¿Tengo que hacer algún pago mensual o anual?',
    answer: `El dominio y el hosting se pagan aparte${
      domainCostText || ' y te digo el costo exacto en la cotización'
    }. Además, los servicios de pago online suelen cobrar una pequeña comisión por venta. Te lo explico todo antes de empezar, sin sorpresas.`,
  },
  {
    question: '¿Qué pasa si no me gusta el diseño?',
    answer: offer.revisionRounds
      ? `Incluye ${revisionsText.item.toLowerCase()} para ajustarlo a tu gusto antes de publicar.`
      : 'Incluye revisiones para ajustarlo a tu gusto antes de publicar.',
  },
  {
    question: 'Ya estoy en apps de delivery, ¿igual me sirve?',
    answer:
      'Sí. Puedes seguir en ellas y sumar tu web como canal propio: los pedidos que llegan por ahí no pagan comisión a ninguna app, y el cliente queda contigo.',
  },
  {
    question: '¿Qué pasa después de publicar?',
    answer: `Sigo disponible para ayudarte con ajustes y dudas${supportPeriodText}.`,
  },
];

/** Selector de la llamada final: cada opción abre WhatsApp con un mensaje distinto. */
export const situations: Situation[] = [
  {
    label: 'Aún no tengo página web',
    message: 'Hola Sebastián, tengo un restaurante sin página web y quiero el diagnóstico gratis.',
  },
  {
    label: 'Tengo web, pero sin pedidos online',
    message: 'Hola Sebastián, mi restaurante ya tiene web pero no recibe pedidos online. Quiero el diagnóstico gratis.',
  },
  {
    label: 'Quiero renovar mi web',
    message: 'Hola Sebastián, quiero renovar la web de mi restaurante. ¿Me ayudas con el diagnóstico gratis?',
  },
];
