# Portafolio de Sebastián Vallejo

Página para dueños de negocios de cualquier rubro. Está hecha con Next.js, React, TypeScript y Tailwind CSS, y es
100 % estática: no tiene servidor ni base de datos.

## Comandos

| Comando           | Para qué sirve                                               |
| ----------------- | ------------------------------------------------------------ |
| `npm install`     | Instala lo necesario (solo la primera vez)                   |
| `npm run dev`     | Abre la página en http://localhost:3000 mientras la editas   |
| `npm run build`   | Genera la página final en `out/`                             |
| `npm run preview` | Muestra lo generado en `out/` en http://localhost:4173       |
| `npm run check`   | Revisa tipos y estilo del código                             |

## Dónde se cambia cada cosa

| Quiero cambiar…                                  | Archivo                          |
| ------------------------------------------------ | -------------------------------- |
| Cualquier texto de la página                     | `content/general.ts`             |
| Teléfono, correo o dirección de la página        | `content/site.ts`                |
| Los rubros del celular de muestra                | `content/trades.ts`              |
| Los dibujos de cada rubro                        | `components/trade-art.tsx`       |
| Colores y letras                                 | `app/globals.css`                |
| Capturas de los clientes                         | `public/images/casos/`           |
| Imagen que sale al compartir el enlace           | `app/opengraph-image.png`        |

Los datos para Google y los asistentes de IA (`lib/structured-data.ts`) salen de esos mismos textos.

Cuando tengas dominio propio, cambia `url` en `content/site.ts`: se actualizan solos el enlace principal, el mapa del
sitio y los datos estructurados.

## Volver a enfocarla en restaurantes

1. Copia `content/general.ts` como `content/restaurantes.ts` y cambia los textos.
2. En esa copia, pon `defaultTrade: "restaurante"`.
3. En `content/index.ts`, importa la nueva copia en lugar de `general`.

La versión anterior para restaurantes está completa en la rama `restaurantes`, que no se publica. Para abrirla:
`git switch restaurantes`, `npm install` y `npm run dev`.
