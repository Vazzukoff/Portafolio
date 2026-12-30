import { m } from 'motion/react';
import { HiPlus } from 'react-icons/hi2';
import { fadeUpVariants, revealOnView, staggerVariants } from '@/animations/variants';
import Section from '@/components/section';
import SectionHeader from '@/components/section.header';
import { faqs } from '@/data/content.data';

/** Responde las objeciones antes de que el cliente tenga que preguntarlas. */
export default function Faq() {
  return (
    <Section id="preguntas" labelledBy="preguntas-title" width="narrow">
      <SectionHeader id="preguntas-title" eyebrow="Preguntas frecuentes" title="Lo que" highlight="suelen preguntarme" align="center" />

      <m.div variants={staggerVariants} {...revealOnView} className="mt-12 space-y-3">
        {faqs.map((faq, index) => (
          <m.details
            key={faq.question}
            variants={fadeUpVariants}
            open={index === 0}
            className="faq card group px-6 py-5 transition-colors duration-300 open:border-terracota/30"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg font-semibold [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-arena text-terracota transition duration-300 ease-suave group-open:rotate-45 group-open:bg-terracota group-open:text-white"
              >
                <HiPlus className="size-4" />
              </span>
            </summary>
            <p className="pt-3 leading-relaxed text-cafe">{faq.answer}</p>
          </m.details>
        ))}
      </m.div>
    </Section>
  );
}
