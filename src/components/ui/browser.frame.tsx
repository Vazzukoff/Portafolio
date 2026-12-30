import type { ReactNode } from 'react';

interface BrowserFrameProps {
  url?: string;
  children: ReactNode;
  className?: string;
}

/** Marco de navegador para mostrar páginas web de ejemplo. */
export default function BrowserFrame({ url, children, className = '' }: BrowserFrameProps) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-borde bg-white shadow-calida ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-borde bg-arena/70 px-4 py-2.5">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-[#F87171]" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-ambar" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-salvia" />
        {url && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-white px-3 py-1 text-xs text-cafe">{url}</span>
        )}
      </div>
      {children}
    </div>
  );
}
