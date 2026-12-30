import type { ReactNode } from 'react';

const WIDTHS = {
  wide: 'max-w-6xl',
  medium: 'max-w-5xl',
  narrow: 'max-w-3xl',
} as const;

interface SectionProps {
  id: string;
  labelledBy: string;
  /** `sand` alterna el fondo para separar visualmente las secciones. */
  tone?: 'plain' | 'sand';
  width?: keyof typeof WIDTHS;
  className?: string;
  children: ReactNode;
}

export default function Section({ id, labelledBy, tone = 'plain', width = 'wide', className = '', children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`px-4 py-20 md:px-8 md:py-28 ${tone === 'sand' ? 'bg-arena/60' : ''} ${className}`}
    >
      <div className={`mx-auto ${WIDTHS[width]}`}>{children}</div>
    </section>
  );
}
