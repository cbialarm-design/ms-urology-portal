import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
}

export function IconButton({ label, children, className = '', ...props }: IconButtonProps) {
  return (
    <button
      aria-label={label}
      className={`p-2 rounded text-slate-lighter hover:text-navy hover:bg-cream-dark transition-colors duration-200 ease-out ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
