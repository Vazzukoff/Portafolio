import { useRef } from 'react';
import { useScrollFrame } from '@/hooks/useScrollFrame';

/** Barra fina en el borde superior que indica cuánto se ha leído de la página. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const bar = ref.current;
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ transform: 'scaleX(0)' }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-terracota via-terracota to-ambar"
    />
  );
}
