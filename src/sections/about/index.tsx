import { m } from 'motion/react';
import { fadeUpVariants, revealOnView, scaleInVariants, staggerVariants } from '@/animations/variants';
import Section from '@/components/section';

const ABOUT_PARAGRAPHS = [
  'Soy desarrollador web y creo páginas para restaurantes que quieren vender por internet sin depender de apps de delivery.',
  'Trabajo por mi cuenta, así que hablas directamente conmigo de principio a fin. Te explico todo sin palabras técnicas y me encargo de la parte difícil, para que tú sigas enfocado en tu cocina.',
];

/** Autoridad y cercanía: una persona real detrás del trabajo. */
export default function About() {
  return (
    <Section id="sobre-mi" labelledBy="sobre-mi-title" tone="sand" width="medium" className="overflow-hidden">
      <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-[0.8fr_1.2fr]">
        <m.div variants={scaleInVariants} {...revealOnView} className="relative mx-auto w-full max-w-[320px]">
          <div aria-hidden="true" className="absolute -inset-3 -rotate-[4deg] rounded-[2rem] bg-ambar/40" />
          <img
            src="/assets/images/sebastian-480.webp"
            srcSet="/assets/images/sebastian-320.webp 320w, /assets/images/sebastian-480.webp 480w"
            sizes="(min-width: 768px) 320px, 80vw"
            width={480}
            height={480}
            alt="Foto de Sebastián Vallejo"
            loading="lazy"
            decoding="async"
            className="relative aspect-square w-full rounded-[2rem] object-cover shadow-calida"
          />
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium shadow-suave">
            Trato directo, sin intermediarios
          </span>
        </m.div>

        <m.div variants={staggerVariants} {...revealOnView}>
          <m.p variants={fadeUpVariants} className="eyebrow">
            Sobre mí
          </m.p>
          <m.h2
            id="sobre-mi-title"
            variants={fadeUpVariants}
            className="mt-4 font-title text-4xl font-semibold tracking-tight md:text-5xl"
          >
            Hola, soy <em className="text-terracota">Sebastián</em>
          </m.h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-cafe">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <m.p key={paragraph} variants={fadeUpVariants}>
                {paragraph}
              </m.p>
            ))}
          </div>
          <m.p variants={fadeUpVariants} className="mt-6 font-title text-2xl italic text-terracota">
            Sebastián Vallejo
          </m.p>
        </m.div>
      </div>
    </Section>
  );
}
