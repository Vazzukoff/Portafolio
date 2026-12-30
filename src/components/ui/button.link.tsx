import type { AnchorHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'light';

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  light: 'btn-light',
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  /** Abre en una pestaña nueva y lo anuncia a los lectores de pantalla. */
  external?: boolean;
  externalLabel?: string;
}

export default function ButtonLink({
  variant = 'primary',
  external = false,
  externalLabel = 'se abre en una pestaña nueva',
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
      className={`btn ${VARIANT_CLASS[variant]} ${className}`}
    >
      {children}
      {external && <span className="sr-only"> ({externalLabel})</span>}
    </a>
  );
}
