import { m } from 'motion/react';
import { fadeUpVariants, revealOnView, staggerVariants } from '@/animations/variants';
import Section from '@/components/section';
import SectionHeader from '@/components/section.header';
import { steps, type Step } from '@/data/content.data';
import { offer } from '@/data/offer.data';

const CARD_TONE: Record<Step['tone'], { card: string; number: string; badge: string; text: string }> = {
  salvia: { card: 'card', number: 'text-terracota/25', badge: 'bg-salvia-suave text-salvia', text: 'text-cafe' },
  arena: { card: 'card', number: 'text-terracota/25', badge: 'bg-arena text-cafe', text: 'text-cafe' },
  oscuro: {
    card: 'rounded-3xl bg-espresso text-crema shadow-calida',
    number: 'text-ambar/60',
    badge: 'bg-white/10 text-crema',
    text: 'text-crema/80',
  },
};

/** Un proceso claro quita la incertidumbre de contratar. */
export default function Process() {
  return (
    <Section id="proceso" labelledBy="proceso-title">
      <SectionHeader id="proceso-title" eyebrow="Cómo trabajamos" title="Tu web lista en" highlight="4 pasos simples" align="center" />

      <m.ol variants={staggerVariants} {...revealOnView} className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const tone = CARD_TONE[step.tone];
          return (
            <m.li key={step.title} variants={fadeUpVariants} className={`${tone.card} relative p-7`}>
              <span aria-hidden="true" className={`block font-title text-5xl font-semibold ${tone.number}`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${tone.badge}`}>
                {step.badge}
              </span>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className={`mt-2 ${tone.text}`}>{step.text}</p>
            </m.li>
          );
        })}
      </m.ol>

      <p className="mt-6 text-center text-sm text-cafe">
        Los {offer.deliveryDays} días cuentan desde que me envías tu carta y tus fotos.
      </p>
    </Section>
  );
}
