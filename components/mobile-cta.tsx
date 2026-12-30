"use client";

import { useEffect, useState } from "react";
import { WhatsAppButton } from "./whatsapp-button";

/** Botón fijo en el celular: aparece cuando el campo del nombre sale de la vista y se oculta en el cierre, que ya tiene el suyo. */
export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const start = document.getElementById("negocio");
    const end = document.getElementById("contacto");
    if (!start || !end) return;
    const onScreen = new Set<Element>([start]);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setVisible(onScreen.size === 0);
    });
    observer.observe(start);
    observer.observe(end);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-10 bg-white px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-200 md:hidden ${visible ? "" : "translate-y-full"}`}
    >
      <WhatsAppButton className="w-full" />
    </div>
  );
}
