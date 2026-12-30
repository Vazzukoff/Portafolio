const PHONE = '51997639634';
const EMAIL = 'sebasvallejo@gmail.com';

/** Enlace que abre WhatsApp con un mensaje ya escrito. */
export const whatsappUrl = (message: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

/** Mensajes que llegan a tu WhatsApp según el botón que toque el visitante. */
export const messages = {
  diagnosis: 'Hola Sebastián, vi tu web y quiero el diagnóstico gratis para mi restaurante.',
  quote: 'Hola Sebastián, quiero una cotización para la página web de mi restaurante.',
  example: 'Hola Sebastián, vi el ejemplo de tu web y quiero una así para mi restaurante.',
} as const;

export const contact = {
  email: EMAIL,
  emailUrl: `mailto:${EMAIL}?subject=${encodeURIComponent('Página web para mi restaurante')}`,
  phoneLabel: '+51 997 639 634',
} as const;
