# Portafolio · Sebastián Vallejo Bezzubikoff

Página para dueños de restaurantes: webs con carta digital, carrito de compras y pago online. Su único objetivo es que el visitante escriba por WhatsApp para pedir el diagnóstico gratis.

## Tecnologías

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 3, con la paleta "Terracota" definida en `tailwind.config.ts`
- Motion para las animaciones al hacer scroll, cargado de forma diferida con `LazyMotion`
- react-icons
- Fuentes autoalojadas con Fontsource: Fraunces para los títulos e Inter para el texto

## Scripts

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # typecheck + build de producción en dist/
npm run preview  # sirve dist/ localmente
npm run lint
```

## Dónde se editan los textos

Todo el contenido está en `src/data/`, así que puedes cambiarlo sin tocar los componentes:

- `offer.data.ts`: datos de tu oferta (medios de pago, plazo, duración del diagnóstico). Los campos en `null` todavía no están confirmados y la web muestra un texto genérico hasta que les pongas un valor:
  - `revisionRounds`: rondas de revisiones, por ejemplo `2`.
  - `supportPeriod`: duración del soporte, por ejemplo `'30 días'`.
  - `domainHostingCost`: costo aproximado de dominio y hosting, por ejemplo `'unos S/ 150 al año'`.
- `content.data.ts`: problemas, beneficios, pasos, lo que incluye, preguntas frecuentes y opciones del selector final.
- `contact.data.ts`: número de WhatsApp, correo y mensajes que llegan ya escritos.
- `project.data.ts`: caso de El Mundo de Gru. Si consigues un testimonio, descomenta `testimonial` y aparecerá en la página.
- `demo.data.ts`: restaurante de ejemplo. Cuando la demo esté publicada, pon su dirección en `url` y aparecerá el botón "Probar la demo".

El texto de "Sobre mí" está en `src/sections/about/index.tsx`.

## Estructura

```
src/
  animations/   variantes de Motion
  components/   menú, botón fijo de WhatsApp en celular, cabecera de sección,
                ilustraciones del Hero y de la demo
    ui/         botones, marco de navegador, plato ilustrado, barra de progreso
  data/         contenido editable
  hooks/        sección activa, scroll
  sections/     hero, problema, beneficios, ejemplo, caso real, sobre mí,
                proceso, qué incluye, preguntas, contacto, footer
public/
  assets/images/            foto de Sebastián en WebP (320/480 px)
  assets/images/projects/   capturas de El Mundo de Gru (escritorio y móvil)
  favicon.svg
docs/
  maqueta.html              maqueta de diseño aprobada (se ve con la configuración
                            "maqueta" de .claude/launch.json; no forma parte del build)
```

## Animaciones

- La portada usa animaciones CSS para no esperar a que cargue JavaScript.
- El resto de secciones aparecen suavemente al entrar en pantalla, una sola vez.
- Todas respetan `prefers-reduced-motion`: con movimiento reducido se muestra el estado final.
