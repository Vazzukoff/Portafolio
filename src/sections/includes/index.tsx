import { m } from 'motion/react';
import { HiCheck } from 'react-icons/hi2';
import { fadeUpVariants, revealOnView, staggerVariants } from '@/animations/variants';
import Section from '@/components/section';
import SectionHeader from '@/components/section.header';
import WhatsAppLink from '@/components/ui/whatsapp.link';
import { messages } from '@/data/contact.data';
import { includes, notIncluded } from '@/data/content.data';

/** Sin precios publicados: todo lo que incluye y una invitación a cotizar. */
export default function Includes() {
  return (
    <Section id="incluye" labelledBy="incluye-title" tone="sand">
      <SectionHeader id="incluye-title" eyebrow="Qué incluye" title="Todo lo que necesitas para" highlight="vender online" />

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <m.div variants={staggerVariants} {...revealOnView} className="card p-7 sm:p-10">
          <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {includes.map((item) => (
              <m.li key={item} variants={fadeUpVariants} className="flex gap-3">
                <HiCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-salvia" />
                {item}
              </m.li>
            ))}
          </ul>
          <m.p variants={fadeUpVariants} className="mt-8 rounded-2xl bg-arena/70 p-4 text-sm leading-relaxed text-cafe">
            <strong className="text-espresso">No incluido:</strong> {notIncluded}
          </m.p>
        </m.div>

        <m.div
          variants={fadeUpVariants}
          {...revealOnView}
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-terracota p-8 text-white shadow-calida sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-20 size-64 rounded-full bg-ambar/30 blur-3xl"
          />
          <div className="relative">
            <h3 className="font-title text-3xl font-semibold">¿Cuánto cuesta?</h3>
            <p className="mt-4 leading-relaxed text-white/90">
              Cada restaurante es distinto. Después del diagnóstico gratis te envío una cotización clara, con todo detallado.
            </p>
          </div>
          <WhatsAppLink message={messages.quote} variant="light" className="relative mt-8">
            Pedir mi cotización
          </WhatsAppLink>
        </m.div>
      </div>
    </Section>
  );
}
