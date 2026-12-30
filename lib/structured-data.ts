import { content } from "@/content";
import { site } from "@/content/site";

const id = (name: string) => `${site.url}/#${name}`;

/** Datos para Google y los asistentes de IA (schema.org). Salen de los mismos textos que se ven en la página. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": id("web"),
      url: site.url,
      name: site.name,
      description: content.meta.description,
      inLanguage: "es-PE",
      publisher: { "@id": id("sebastian") },
    },
    {
      "@type": "Person",
      "@id": id("sebastian"),
      name: site.name,
      jobTitle: "Desarrollador web",
      image: `${site.url}/images/sebastian-480.webp`,
      url: site.url,
      email: `mailto:${site.email}`,
      telephone: `+${site.whatsapp}`,
      homeLocation: { "@type": "City", name: site.city },
    },
    {
      "@type": "Service",
      "@id": id("servicio"),
      name: "Diseño de páginas web para negocios",
      serviceType: "Diseño y desarrollo de páginas web",
      description: content.hero.text,
      provider: { "@id": id("sebastian") },
      audience: { "@type": "Audience", audienceType: content.audience },
      areaServed: [
        { "@type": "City", name: site.city },
        { "@type": "Country", name: site.country },
      ],
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: `https://wa.me/${site.whatsapp}`,
        availableLanguage: "es",
      },
    },
    ...content.cases.items.map((item) => ({
      "@type": "WebSite",
      "@id": id(item.id),
      name: item.name,
      url: item.url,
      description: item.summary,
      creator: { "@id": id("sebastian") },
    })),
    {
      "@type": "FAQPage",
      "@id": id("preguntas"),
      inLanguage: "es-PE",
      mainEntity: content.faq.items.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};
