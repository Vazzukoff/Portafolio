import type { ReactNode } from 'react';
import { m } from 'motion/react';
import { fadeUpVariants, revealOnView, staggerVariants } from '@/animations/variants';

interface SectionHeaderProps {
  /** id del h2, para `aria-labelledby` de la sección. */
  id: string;
  eyebrow: string;
  title: string;
  /** Palabras destacadas en cursiva terracota. */
  highlight: string;
  /** Texto pegado después del destacado, por ejemplo "?". */
  after?: string;
  align?: 'left' | 'center';
  badge?: ReactNode;
  children?: ReactNode;
}

export default function SectionHeader({
  id,
  eyebrow,
  title,
  highlight,
  after = '',
  align = 'left',
  badge,
  children,
}: SectionHeaderProps) {
  return (
    <m.div
      variants={staggerVariants}
      {...revealOnView}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <m.p
        variants={fadeUpVariants}
        className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="eyebrow">{eyebrow}</span>
        {badge}
      </m.p>
      <m.h2
        id={id}
        variants={fadeUpVariants}
        className="mt-4 text-balance font-title text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl"
      >
        {title} <em className="text-terracota">{highlight}</em>
        {after}
      </m.h2>
      {children && (
        <m.p variants={fadeUpVariants} className="mt-5 text-lg leading-relaxed text-cafe">
          {children}
        </m.p>
      )}
    </m.div>
  );
}
