import { m } from 'motion/react';
import { HiArrowRight } from 'react-icons/hi2';
import { fadeUpVariants, revealOnView, staggerVariants } from '@/animations/variants';
import DemoShowcase from '@/components/demo/demo.showcase';
import Section from '@/components/section';
import ButtonLink from '@/components/ui/button.link';
import WhatsAppLink from '@/components/ui/whatsapp.link';
import { messages } from '@/data/contact.data';
import { demoRestaurant } from '@/data/demo.data';
import { paymentMethodsText } from '@/data/offer.data';

const STEPS = ['Elige tus platos', 'Revisa tu pedido', `Paga con ${paymentMethodsText}`];

/** "Ver para creer": cómo se vería la web de su restaurante. */
export default function Demo() {
  const demoUrl = demoRestaurant.url;

  return (
    <Section id="ejemplo" labelledBy="ejemplo-title" tone="sand" className="overflow-hidden">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <m.div variants={staggerVariants} {...revealOnView}>
          <m.p variants={fadeUpVariants} className="eyebrow">
            Ejemplo
          </m.p>
          <m.h2
            id="ejemplo-title"
            variants={fadeUpVariants}
            className="mt-4 text-balance font-title text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl"
          >
            Así se vería <em className="text-terracota">la web de tu restaurante</em>
          </m.h2>
          <m.p variants={fadeUpVariants} className="mt-5 text-lg leading-relaxed text-cafe">
            {demoUrl
              ? 'Toca la carta, agrega platos al carrito y llega hasta el pago. Es un restaurante de demostración, pero funciona igual que uno real.'
              : 'Una carta clara, un carrito sencillo y el pago en pocos toques. Así de fácil será para tus clientes pedirte.'}
          </m.p>

          <m.ol variants={staggerVariants} className="mt-8 space-y-4">
            {STEPS.map((step, index) => (
              <m.li key={step} variants={fadeUpVariants} className="flex items-center gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white font-semibold text-terracota shadow-suave">
                  {index + 1}
                </span>
                {step}
              </m.li>
            ))}
          </m.ol>

          <m.div variants={fadeUpVariants} className="mt-9">
            {demoUrl ? (
              <ButtonLink href={demoUrl} external className="group">
                Probar la demo
                <HiArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </ButtonLink>
            ) : (
              <WhatsAppLink message={messages.example}>Quiero una web así</WhatsAppLink>
            )}
          </m.div>
        </m.div>

        <DemoShowcase />
      </div>
    </Section>
  );
}
