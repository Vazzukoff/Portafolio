import { useEffect, useRef, useState } from 'react';
import WhatsAppLink from '@/components/ui/whatsapp.link';
import { messages } from '@/data/contact.data';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';

const NAV_ITEMS = [
  { id: 'beneficios', label: 'Beneficios' },
  { id: 'ejemplo', label: 'Ejemplo' },
  { id: 'proceso', label: 'Cómo trabajo' },
  { id: 'preguntas', label: 'Preguntas' },
] as const;

/** Todas las secciones, para que el indicador desaparezca fuera de las del menú. */
const OBSERVED_SECTIONS = [
  'inicio',
  'problema',
  'beneficios',
  'ejemplo',
  'caso',
  'sobre-mi',
  'proceso',
  'incluye',
  'preguntas',
  'contacto',
];

export default function Navbar() {
  const active = useActiveSection(OBSERVED_SECTIONS);
  const scrolled = useScrolled(8);
  const trackRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  // Píldora que se desliza hasta el enlace de la sección visible.
  useEffect(() => {
    const measure = () => {
      const link = trackRef.current?.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
      setIndicator((previous) =>
        link ? { left: link.offsetLeft, width: link.offsetWidth, visible: true } : { ...previous, visible: false },
      );
    };

    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-500 ease-suave ${
        scrolled
          ? 'border-borde/80 bg-crema/85 shadow-[0_10px_30px_-22px_rgba(124,45,18,0.45)] backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a href="#inicio" className="group flex items-center gap-2.5 rounded-xl">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-xl bg-terracota font-title text-lg font-semibold text-white transition-transform duration-500 ease-suave motion-safe:group-hover:-rotate-6"
          >
            S
          </span>
          <span className="leading-tight">
            <span className="block font-title text-[1.05rem] font-semibold">Sebastián Vallejo</span>
            <span className="block text-xs text-cafe">Webs para restaurantes</span>
          </span>
        </a>

        <ul ref={trackRef} className="relative hidden items-center gap-1 text-sm font-medium lg:flex">
          <li
            aria-hidden="true"
            className="absolute inset-y-0 left-0 rounded-full bg-terracota-suave transition-[transform,width,opacity] duration-500 ease-suave"
            style={{
              width: indicator.width,
              transform: `translateX(${indicator.left}px)`,
              opacity: indicator.visible ? 1 : 0,
            }}
          />
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative block rounded-full px-4 py-2 transition-colors duration-300 ${
                    isActive ? 'text-terracota-oscuro' : 'text-cafe hover:text-terracota'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <WhatsAppLink
          message={messages.diagnosis}
          className="hidden px-5 py-2.5 text-sm sm:inline-flex"
          iconClassName="size-4"
        >
          Diagnóstico gratis
        </WhatsAppLink>
      </nav>
    </header>
  );
}
