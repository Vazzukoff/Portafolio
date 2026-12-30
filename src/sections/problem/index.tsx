import { m } from 'motion/react';
import { fadeUpVariants, revealOnView, staggerVariants } from '@/animations/variants';
import Section from '@/components/section';
import SectionHeader from '@/components/section.header';
import { pains } from '@/data/content.data';

/** El dolor primero: el dueño se reconoce en estas situaciones antes de ver la solución. */
export default function Problem() {
  return (
    <Section id="problema" labelledBy="problema-title" tone="sand">
      <SectionHeader id="problema-title" eyebrow="El problema" title="¿Te suena" highlight="familiar" after="?" align="center">
        Muchos restaurantes con buena comida pierden ventas por cosas que tienen solución.
      </SectionHeader>

      <m.ul variants={staggerVariants} {...revealOnView} className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
        {pains.map(({ icon: Icon, title, text }) => (
          <m.li key={title} variants={fadeUpVariants} className="flex">
            <div className="card card-hover flex w-full gap-5 p-6 md:p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-terracota-suave text-terracota">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-snug">{title}</h3>
                <p className="mt-1.5 text-cafe">{text}</p>
              </div>
            </div>
          </m.li>
        ))}
      </m.ul>

      <m.p
        variants={fadeUpVariants}
        {...revealOnView}
        className="mx-auto mt-14 max-w-2xl text-balance text-center font-title text-2xl leading-snug md:text-3xl"
      >
        Tu comida ya es buena. Lo que falta es una forma fácil de <em className="text-terracota">pedirla y pagarla</em>.
      </m.p>
    </Section>
  );
}
