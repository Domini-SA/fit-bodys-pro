import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

type Variant = 'primary' | 'secondary';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-sm text-center font-sans font-semibold whitespace-nowrap select-none transition-[background-color,color,border-color,transform,box-shadow] duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:-translate-y-px active:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:translate-y-0';

const sizes: Record<Size, string> = {
  md: 'min-h-14 px-7 text-button md:min-h-13',
  sm: 'min-h-11 px-5 text-body-s',
};

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-on-ink hover:bg-primary-hover hover:shadow-[0_3px_0_var(--color-ink)] disabled:bg-disabled-bg disabled:text-disabled-text',
  secondary:
    'border-2 border-ink bg-surface text-ink hover:bg-bg hover:shadow-[0_3px_0_var(--color-ink)] disabled:border-disabled-bg disabled:text-disabled-text',
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn(base, sizes[size], variants[variant], className)} {...rest} />;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...rest
}: Common & { href: string; target?: string; rel?: string; 'aria-label'?: string; onClick?: () => void }) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
