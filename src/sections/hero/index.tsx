import { Fragment } from 'react';
import { HiArrowRight, HiCheck } from 'react-icons/hi2';
import MenuPhone from '@/components/hero/menu.phone';
import ButtonLink from '@/components/ui/button.link';
import WhatsAppLink from '@/components/ui/whatsapp.link';
import { messages } from '@/data/contact.data';
import { heroProofs } from '@/data/content.data';
import { offer, paymentMethodsText } from '@/data/offer.data';

const TITLE_WORDS = ['Que', 'tus', 'clientes', 'te', 'pidan', 'y', 'te', 'paguen'];
const HIGHLIGHT_WORDS = ['directo', 'a', 'ti'];

/** Cada palabra sube desde una máscara, una tras otra (solo CSS: no retrasa el primer pintado). */
function Word({ word, index, italic = false }: { word: string; index: number; italic?: boolean }) {
  return (
    <span className={`inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top ${italic ? 'pr-[0.08em] -mr-[0.08em]' : ''}`}>
      <span
        className={`inline-block motion-safe:animate-word-up ${italic ? 'italic text-terracota' : ''}`}
        style={{ animationDelay: `${100 + index * 55}ms` }}
      >
        {word}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.22),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/2 size-[480px] rounded-full bg-[radial-gradient(circle,rgba(194,65,12,0.12),transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-4 pb-24 pt-10 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28 lg:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-borde bg-white/80 px-3.5 py-1.5 text-sm font-medium text-cafe motion-safe:animate-fade-up">
            <span aria-hidden="true" className="size-2 rounded-full bg-salvia" />
            Páginas web para restaurantes
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-title text-[2.55rem] font-semibold leading-[1.04] tracking-tight min-[400px]:text-5xl sm:text-6xl lg:text-[4.1rem]"
          >
            {TITLE_WORDS.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <Word word={word} index={index} />{' '}
              </Fragment>
            ))}
            {HIGHLIGHT_WORDS.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <Word word={word} index={TITLE_WORDS.length + index} italic />
                {index < HIGHLIGHT_WORDS.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cafe motion-safe:animate-fade-up motion-safe:[animation-delay:550ms]">
            Diseño la página web de tu restaurante con carta digital, carrito de compras y pago con {paymentMethodsText}.
            Sin depender de apps de delivery.
          </p>

          <div className="mt-9 flex flex-col gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:650ms] sm:flex-row sm:items-center">
            <WhatsAppLink message={messages.diagnosis}>Pide tu diagnóstico gratis</WhatsAppLink>
            <ButtonLink href="#ejemplo" variant="secondary" className="group">
              Ver un ejemplo
              <HiArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </ButtonLink>
          </div>
          <p className="mt-3 text-sm text-cafe motion-safe:animate-fade-up motion-safe:[animation-delay:700ms]">
            {offer.diagnosisMinutes} minutos, sin compromiso.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-borde pt-6 text-sm font-medium motion-safe:animate-fade-up motion-safe:[animation-delay:800ms]">
            {heroProofs.map((proof) => (
              <li key={proof} className="flex items-center gap-2">
                <HiCheck aria-hidden="true" className="size-4 text-salvia" />
                {proof}
              </li>
            ))}
          </ul>
        </div>

        <MenuPhone />
      </div>
    </section>
  );
}
