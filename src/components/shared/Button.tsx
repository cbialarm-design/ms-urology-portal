import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

const base =
  'inline-flex items-center justify-center gap-2 font-sans text-sm font-medium transition-colors duration-200 ease-out disabled:opacity-50 disabled:cursor-not-allowed';

const variants: Record<Variant, string> = {
  primary:
    'bg-navy text-white px-5 py-2.5 rounded hover:bg-navy-light focus-visible:ring-2 focus-visible:ring-navy-lighter',
  secondary:
    'border border-rule text-navy px-5 py-2.5 rounded hover:bg-cream-dark focus-visible:ring-2 focus-visible:ring-navy-lighter',
  ghost:
    'text-slate-light px-3 py-2 rounded hover:text-navy hover:bg-cream-dark',
};

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
