import { useState } from 'react';
import { m } from 'motion/react';
import { fadeUpVariants, revealOnView, scaleInVariants, staggerVariants } from '@/animations/variants';
import WhatsAppLink from '@/components/ui/whatsapp.link';
import { contact } from '@/data/contact.data';
import { situations } from '@/data/content.data';
import { offer } from '@/data/offer.data';

/**
 * Cierre con un pequeño compromiso: el visitante elige su situación y el botón
 * abre WhatsApp con un mensaje pensado para ella.
 */
export default function Contact() {
  const [selected, setSelected] = useState(0);

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="px-4 pb-24 md:px-8 md:pb-32">
      <m.div
        variants={scaleInVariants}
        {...revealOnView}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-espresso px-5 py-14 text-center text-crema shadow-calida sm:px-12 md:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.28),transparent_65%)]"
        />

        <m.div variants={staggerVariants} {...revealOnView} className="relative">
          <m.h2
            id="contacto-title"
            variants={fadeUpVariants}
            className="mx-auto max-w-3xl text-balance font-title text-4xl font-semibold leading-tight tracking-tight md:text-6xl"
          >
            Tu próximo pedido puede llegar <em className="text-ambar-claro">desde tu propia web</em>
          </m.h2>
          <m.p variants={fadeUpVariants} className="mx-auto mt-5 max-w-xl text-lg text-crema/80">
            Cuéntame en qué situación estás y empezamos con un diagnóstico gratis de {offer.diagnosisMinutes} minutos.
          </m.p>

          <m.fieldset variants={fadeUpVariants} className="mt-10">
            <legend className="mx-auto text-sm font-semibold uppercase tracking-wider text-crema/70">
              ¿En qué situación estás?
            </legend>
            <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              {situations.map((situation, index) => {
                const isSelected = index === selected;
                return (
                  <button
                    key={situation.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelected(index)}
                    className={`rounded-full border px-5 py-3 text-sm font-medium transition duration-300 ease-suave ${
                      isSelected
                        ? 'border-ambar-claro bg-ambar-claro text-espresso'
                        : 'border-white/25 text-crema hover:border-white/60 hover:bg-white/5'
                    }`}
                  >
                    {situation.label}
                  </button>
                );
              })}
            </div>
          </m.fieldset>

          <m.div variants={fadeUpVariants} className="mt-10">
            <WhatsAppLink message={situations[selected].message} className="w-full px-5 py-4 sm:w-auto sm:px-8 sm:text-lg">
              Pedir mi diagnóstico gratis
            </WhatsAppLink>
          </m.div>
          <m.p variants={fadeUpVariants} className="mt-4 text-sm text-crema/70">
            Sin compromiso · Te respondo yo personalmente
          </m.p>
          <m.p variants={fadeUpVariants} className="mt-6 text-sm text-crema/70">
            ¿Prefieres correo?{' '}
            <a
              href={contact.emailUrl}
              className="font-medium text-crema underline decoration-ambar underline-offset-4 transition-colors hover:text-ambar-claro"
            >
              {contact.email}
            </a>
          </m.p>
        </m.div>
      </m.div>
    </section>
  );
}
