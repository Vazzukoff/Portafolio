import { content } from "@/content";
import type { CaseStudy } from "@/content/types";
import { CheckIcon } from "./icons";
import { Phone } from "./phone";

const DIR = "/images/casos";

function Devices({ item }: { item: CaseStudy }) {
  return (
    <div className="relative pb-10 pr-[12%] md:pb-16">
      <img
        src={`${DIR}/${item.image}-computadora-800.webp`}
        srcSet={`${DIR}/${item.image}-computadora-800.webp 800w, ${DIR}/${item.image}-computadora-1440.webp 1440w`}
        sizes="(min-width: 1024px) 600px, 88vw"
        width={1440}
        height={900}
        alt={item.desktopAlt}
        loading="lazy"
        className="h-auto w-full rounded-lg"
      />
      <Phone className="absolute! right-0 bottom-0 w-[34%]! max-w-52">
        <img
          src={`${DIR}/${item.image}-celular-360.webp`}
          srcSet={`${DIR}/${item.image}-celular-360.webp 360w, ${DIR}/${item.image}-celular-640.webp 640w`}
          sizes="(min-width: 1024px) 208px, 34vw"
          width={390}
          height={844}
          alt={item.phoneAlt}
          loading="lazy"
        />
      </Phone>
    </div>
  );
}

/** Cada cliente ocupa una franja con los colores de su marca. */
export function Cases() {
  const { title, text, items } = content.cases;
  return (
    <section id="casos" aria-labelledby="casos-titulo">
      <div className="wrap pb-12 md:pb-16">
        <h2 id="casos-titulo" className="max-w-3xl text-4xl md:text-6xl">
          {title}
        </h2>
        <p className="mt-5 max-w-xl text-lg text-cafe md:text-xl">{text}</p>
      </div>
      {items.map((item) => (
        <article key={item.id} style={{ backgroundColor: item.colors.bg, color: item.colors.ink }}>
          <div className="wrap grid grid-cols-1 items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <Devices item={item} />
            <div>
              <h3 className="text-4xl md:text-5xl">{item.name}</h3>
              <p className="mt-4 text-lg leading-snug md:text-xl">{item.summary}</p>
              <ul className="mt-6 grid gap-3">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-3 leading-snug">
                    <CheckIcon className="mt-0.5 size-5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-11 items-center text-lg font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                Visitar la web de {item.name}
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
