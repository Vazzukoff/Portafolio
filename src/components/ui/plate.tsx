import type { CSSProperties } from 'react';

interface PlateProps {
  /** Color de la comida y color del acompañamiento. */
  colors: readonly [string, string];
  className?: string;
}

/** Plato ilustrado con CSS: sirve de foto provisional en los ejemplos. */
export default function Plate({ colors, className = '' }: PlateProps) {
  const style = { '--f1': colors[0], '--f2': colors[1] } as CSSProperties;
  return <span aria-hidden="true" className={`plate block shrink-0 ${className}`} style={style} />;
}
