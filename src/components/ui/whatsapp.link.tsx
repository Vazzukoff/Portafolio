import type { ReactNode } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import ButtonLink, { type ButtonVariant } from '@/components/ui/button.link';
import { whatsappUrl } from '@/data/contact.data';

interface WhatsAppLinkProps {
  /** Mensaje que aparece ya escrito en WhatsApp. */
  message: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  iconClassName?: string;
}

/** Botón que abre una conversación de WhatsApp: la acción principal de toda la página. */
export default function WhatsAppLink({
  message,
  children,
  variant = 'primary',
  className = '',
  iconClassName = 'size-5',
}: WhatsAppLinkProps) {
  return (
    <ButtonLink href={whatsappUrl(message)} external externalLabel="abre WhatsApp" variant={variant} className={className}>
      <FaWhatsapp aria-hidden="true" className={`shrink-0 ${iconClassName}`} />
      {children}
    </ButtonLink>
  );
}
