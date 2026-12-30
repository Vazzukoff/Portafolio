import { useEffect, useRef } from 'react';

/**
 * Ejecuta `onFrame` como mucho una vez por frame al hacer scroll o cambiar el tamaño
 * de la ventana (y una vez al montar). Ideal para escribir estilos directamente en el DOM.
 */
export function useScrollFrame(onFrame: () => void) {
  const callback = useRef(onFrame);

  useEffect(() => {
    callback.current = onFrame;
  });

  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      callback.current();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };

    run();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
}
