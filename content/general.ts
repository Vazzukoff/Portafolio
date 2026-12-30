import type { PageContent } from "./types";

/** Todos los textos de la página para negocios de cualquier rubro. */
export const general: PageContent = {
  meta: {
    title: "Sebastián Vallejo | Páginas web para negocios en Lima",
    description:
      "Diseño la página web de tu negocio y te la muestro funcionando en un celular antes de que pagues. Trabajo en Lima en persona y en todo el Perú por WhatsApp.",
  },
  defaultTrade: "tienda",
  audience: "Dueños de negocios en el Perú",
  hero: {
    title: ["Primero ves tu web.", "Después decides."],
    text: "Diseño la página web de tu negocio y te la muestro funcionando en un celular, antes de que pagues nada.",
    nameLabel: "Escribe el nombre de tu negocio y mira",
    tradeLabel: "¿A qué se parece más tu negocio?",
  },
  method: {
    title: "Cuando hablamos por primera vez, tu web ya existe",
    text: "Lo normal es pagar por algo que solo puedes imaginar. Yo trabajo al revés.",
    notes: ["Qué ofreces", "Quién te compra", "Qué te preguntan", "Dónde y cuándo atiendes"],
    steps: [
      {
        title: "Investigo tu negocio",
        text: "Reviso qué ofreces, quién te compra y qué necesita saber una persona antes de escribirte.",
      },
      {
        title: "Diseño tu web",
        text: "La hago solo para ti: con tus colores, tus servicios y tu manera de hablar.",
      },
      {
        title: "La publico en internet",
        text: "Tu web ya tiene su enlace y se abre desde cualquier celular o computadora.",
      },
      {
        title: "Te la pongo en la mano",
        text: "En la primera conversación te paso mi celular con tu web abierta. La recorres con calma y recién ahí te hago mi propuesta.",
      },
    ],
    bubble: "Mira, esta es tu web",
    closing: {
      title: "¿Me escribes tú primero?",
      text: "Funciona igual: preparo una primera versión de tu web y te la muestro, sin costo ni compromiso. Si estás fuera de Lima, lo hacemos por WhatsApp o videollamada.",
    },
  },
  cases: {
    title: "Dos negocios que ya tienen la suya",
    text: "Los dos vieron su web funcionando antes de decidir.",
    items: [
      {
        id: "global-scooters",
        name: "Global Scooters",
        summary: "Tienda y taller de motos y patinetes eléctricos, con locales en Lima y Callao.",
        features: [
          "Catálogo de modelos, accesorios y repuestos con filtros",
          "Un asistente que hace 4 preguntas y recomienda un modelo",
          "Pedidos y cotizaciones que llegan por WhatsApp",
          "Mapa y dirección de cada tienda",
        ],
        url: "https://www.global-scooter.com",
        colors: { bg: "#0A4A33", ink: "#FFFFFF" },
        image: "global-scooters",
        phoneAlt: "Catálogo de Global Scooters visto en un celular",
        desktopAlt: "Catálogo de Global Scooters visto en una computadora",
      },
      {
        id: "mundo-de-gru",
        name: "El Mundo de Gru",
        summary: "Nido de educación inicial en Magdalena del Mar, para niños de hasta 5 años.",
        features: [
          "Botón para agendar una visita desde la primera pantalla",
          "Servicios, aulas y galería para que las familias conozcan el nido",
          "Formulario de contacto y WhatsApp",
          "Mapa y dirección para llegar",
        ],
        url: "https://www.nidomundodegru.com",
        colors: { bg: "#8ADBD1", ink: "#2A1E17" },
        image: "mundo-de-gru",
        phoneAlt: "Portada de El Mundo de Gru vista en un celular",
        desktopAlt: "Portada de El Mundo de Gru vista en una computadora",
      },
    ],
  },
  search: {
    title: "Una web que Google y la IA pueden entender",
    text: "Tus clientes buscan en Google y, cada vez más, le preguntan a asistentes como ChatGPT, Claude o Gemini. Preparar tu web para que aparezca en esos lugares se llama SEO.",
    question: [
      { text: "¿Dónde " },
      { text: "reparan scooters eléctricos", mark: 0 },
      { text: " " },
      { text: "en Lince", mark: 1 },
      { text: " " },
      { text: "un sábado", mark: 2 },
      { text: "?" },
    ],
    questionCaption: "Así pregunta una persona. Tu web tiene que responder cada parte:",
    answers: [
      { label: "Qué ofreces", text: "Tus productos y servicios, con las palabras que usan tus clientes." },
      { label: "Dónde estás", text: "Tu dirección, tu zona y cómo llegar." },
      { label: "Cuándo atiendes", text: "Tus días y horarios, escritos con claridad." },
    ],
    places: [
      {
        title: "En Google",
        text: "Google lee tu web para decidir en qué búsquedas mostrarla. Le ayudan los textos claros, que cargue rápido y que se vea bien en el celular.",
      },
      {
        title: "En ChatGPT, Claude y Gemini",
        text: "Estos asistentes pueden consultar páginas web para responder. Si tus datos están bien escritos y ordenados, les es más fácil entender qué haces, dónde y para quién.",
      },
    ],
    honest: {
      title: "Lo que no te voy a prometer",
      text: "Nadie puede asegurarte el primer lugar en Google ni que una IA te recomiende: eso lo deciden ellos. Lo que sí depende de mí es entregarte una web bien preparada.",
    },
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      {
        question: "¿Cuánto cuesta ver mi web?",
        answer: "Nada. Preparo una primera versión y te la muestro sin costo. Si no te convence, no me debes nada.",
      },
      {
        question: "¿Y cuánto cuesta quedarme con ella?",
        answer: "Depende de lo que necesite tu negocio. Te doy el precio en la propuesta, cuando ya viste tu web y sabes qué estás comprando.",
      },
      {
        question: "¿Puedo pedir cambios?",
        answer: "Sí, las revisiones están incluidas. Me dices qué quieres ajustar y lo corrijo.",
      },
      {
        question: "¿Hay algo que se pague aparte?",
        answer:
          "Sí: el dominio, que es tu dirección en internet, y el hosting, que es el servicio que mantiene tu web en línea. Los pagas por separado y te explico las opciones antes de empezar.",
      },
      {
        question: "¿Mis clientes podrán comprar en la web?",
        answer:
          "Podrán ver lo que ofreces y escribirte por WhatsApp con el mensaje ya preparado. El pago lo coordinas tú directamente con ellos.",
      },
      {
        question: "¿Trabajas fuera de Lima?",
        answer: "Sí. En Lima puedo ir a tu negocio. En el resto del Perú te muestro tu web por WhatsApp o videollamada.",
      },
    ],
  },
  contact: {
    titleStart: "¿Quieres ver la web de",
    fallbackName: "tu negocio",
    text: "Escríbeme por WhatsApp y cuéntame a qué te dedicas. Preparo una primera versión y te la muestro funcionando, sin costo ni compromiso.",
    about: "Soy Sebastián, desarrollador web en Lima. Trabajo por mi cuenta, así que hablas conmigo de principio a fin.",
  },
  cta: "Quiero ver mi web",
  whatsapp: {
    withName: "Hola Sebastián, mi negocio se llama {nombre}. Quiero ver cómo sería mi web.",
    withoutName: "Hola Sebastián, tengo un negocio y quiero ver cómo sería mi web.",
  },
};
