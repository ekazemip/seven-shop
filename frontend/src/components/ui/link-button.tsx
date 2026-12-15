import Link from 'next/link';
import type { ReactNode } from 'react';

export default function LinkButton({
  children,
  href,
  variant = 'primary',
  className = '',
}: {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}) {
  let variantClasses;
  if (variant === 'primary') {
    variantClasses =
      'bg-primary text-on-primary border-transparent hover:bg-primary-hover active:bg-primary-active';
  } else if (variant === 'secondary') {
    variantClasses =
      '	bg-transparent text-text border-border-strong hover:bg-raised active:bg-overlay';
  }
  return (
    <Link
      href={href}
      className={`${variantClasses} ${className} inline-flex items-center justify-center gap-2 min-h-12 px-4 py-2 rounded-md
      text-button border transition-colors duration-150
      focus-visible:outline-2 focus-visible:outline-offset-2
      focus-visible:outline-link`}
    >
      {children}
    </Link>
  );
}
