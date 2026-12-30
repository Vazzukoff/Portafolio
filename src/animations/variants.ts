import type { Variants } from 'motion/react';

/** Curva de salida suave (tipo easeOutQuint) usada en todo el sitio. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Contenedor: no se anima él mismo, solo escalona a sus hijos. */
export const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

/** Textos y tarjetas: suben un poco mientras aparecen. */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/** Ilustraciones grandes: aparecen con una leve escala. */
export const scaleInVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE_OUT } },
};

/** Para bloques que se animan cuando ellos mismos entran en pantalla. */
export const revealOnView = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.15 },
} as const;
