"use client";

import { content } from "@/content";
import { site } from "@/content/site";
import { useBusiness } from "./business";
import { WhatsAppButton } from "./whatsapp-button";

/** Cierre: repite el nombre que el visitante escribió al inicio. */
export function Contact() {
  const { typedName } = useBusiness();
  const { titleStart, fallbackName, text, about } = content.contact;
  return (
    <footer className="bg-terracota text-white">
      <section
        id="contacto"
        aria-labelledby="contacto-titulo"
        className="wrap grid grid-cols-1 items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.6fr_1fr] lg:gap-16"
      >
        <div className="min-w-0">
          <h2 id="contacto-titulo" className="text-5xl wrap-anywhere md:text-7xl">
            {titleStart} <span className="text-ambar">{typedName || fallbackName}</span>?
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-normal md:text-xl">{text}</p>
          <WhatsAppButton tone="ambar" className="mt-8 w-full sm:w-auto" />
          <p className="mt-5 text-lg">
            O escríbeme a{" "}
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </div>
        <div className="flex items-center gap-5 lg:block">
          <img
            src="/images/sebastian-320.webp"
            srcSet="/images/sebastian-320.webp 320w, /images/sebastian-480.webp 480w"
            sizes="(min-width: 1024px) 288px, 112px"
            width={480}
            height={480}
            alt={`Foto de ${site.name}`}
            loading="lazy"
            className="size-28 shrink-0 rounded-3xl object-cover lg:size-72"
          />
          <p className="text-lg leading-snug lg:mt-6 lg:max-w-72">{about}</p>
        </div>
      </section>
      <p className="wrap pb-28 md:pb-8">
        {site.name}, {site.city}, {site.country}
      </p>
    </footer>
  );
}
