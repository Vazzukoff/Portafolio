import { useEffect, useState } from 'react';
import WhatsAppLink from '@/components/ui/whatsapp.link';
import { messages } from '@/data/contact.data';
import { useScrolled } from '@/hooks/useScrolled';

/**
 * Botón de WhatsApp fijo abajo en el celular, donde llega el pulgar.
 * Aparece después del Hero y se oculta en la sección de contacto, que ya tiene el suyo.
 */
export default function MobileCta() {
  const pastHero = useScrolled(520);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const contactSection = document.getElementById('contacto');
    if (!contactSection) return;
    const observer = new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting));
    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !contactVisible;

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-borde bg-crema/95 px-3 pt-3 backdrop-blur-md transition-transform duration-500 ease-suave pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <WhatsAppLink message={messages.diagnosis} className="w-full">
        <span>
          Diagnóstico gratis<span className="hidden min-[360px]:inline"> por WhatsApp</span>
        </span>
      </WhatsAppLink>
    </div>
  );
}
