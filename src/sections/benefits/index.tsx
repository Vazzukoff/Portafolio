import { m } from 'motion/react';
import { fadeUpVariants, revealOnView, staggerVariants } from '@/animations/variants';
import Section from '@/components/section';
import SectionHeader from '@/components/section.header';
import { benefits } from '@/data/content.data';
import { formatPrice, sampleOrderTotal } from '@/data/demo.data';

/** Lo que gana el restaurante, contado como beneficios y no como tecnología. */
export default function Benefits() {
  return (
    <Section id="beneficios" labelledBy="beneficios-title">
      <SectionHeader
        id="beneficios-title"
        eyebrow="Lo que obtienes"
        title="Una web que vende por ti,"
        highlight="incluso cuando estás en la cocina"
      />

      <m.ul variants={staggerVariants} {...revealOnView} className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {benefits.map(({ icon: Icon, title, text, featured }) =>
          featured ? (
            <m.li
              key={title}
              variants={fadeUpVariants}
              className="relative overflow-hidden rounded-3xl bg-terracota p-7 text-white shadow-calida"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-ambar/30 blur-2xl"
              />
              <span className="relative grid size-12 place-items-center rounded-2xl bg-white/15">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="relative mt-5 text-xl font-semibold">{title}</h3>
              <p className="relative mt-2 text-white/90">{text}</p>
              <div
                aria-hidden="true"
                className="relative mt-6 flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm ring-1 ring-white/20"
              >
                <span>Pedido #128 · {formatPrice(sampleOrderTotal)}</span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-salvia">Pagado</span>
              </div>
            </m.li>
          ) : (
            <m.li key={title} variants={fadeUpVariants} className="flex">
              <div className="card card-hover group w-full p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-arena text-terracota transition-colors duration-300 group-hover:bg-terracota group-hover:text-white">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-cafe">{text}</p>
              </div>
            </m.li>
          ),
        )}
      </m.ul>
    </Section>
  );
}
