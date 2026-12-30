import type { Project } from '@/models/project.model';

const IMAGES = '/assets/images/projects';

export const featuredProject: Project = {
  id: 'el-mundo-de-gru',
  title: 'El Mundo de Gru',
  category: 'Sitio web · Centro educativo',
  description:
    'No es un restaurante, pero el objetivo era el mismo: que los encuentren en Google y les escriban. ' +
    'Diseñé el sitio, lo preparé para Google, añadí un formulario de contacto y me encargué del dominio y la publicación.',
  results: [
    { value: '99/100', label: 'en Lighthouse, la prueba de calidad web de Google' },
    { value: 'Contactos reales', label: 'llegan desde su formulario web' },
    { value: 'Se ve bien', label: 'en celular, tablet y computadora' },
  ],
  // testimonial: { quote: '…', author: 'Nombre', role: 'Cargo' },
  url: 'https://www.nidomundodegru.com',
  screenshots: {
    desktop: {
      src: `${IMAGES}/gru-desktop-1280.webp`,
      srcSet: `${IMAGES}/gru-desktop-800.webp 800w, ${IMAGES}/gru-desktop-1280.webp 1280w, ${IMAGES}/gru-desktop-1920.webp 1920w`,
      width: 1280,
      height: 800,
      alt: 'Página de inicio del sitio de El Mundo de Gru vista en una computadora',
    },
    mobile: {
      src: `${IMAGES}/gru-mobile-240.webp`,
      srcSet: `${IMAGES}/gru-mobile-240.webp 240w, ${IMAGES}/gru-mobile-420.webp 420w`,
      width: 240,
      height: 519,
      alt: 'El sitio de El Mundo de Gru visto en un celular',
    },
  },
};
