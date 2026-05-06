import type { ReactNode } from 'react';

type TagVariant = 'default' | 'ochre' | 'success' | 'muted';

const styles: Record<TagVariant, string> = {
  default: 'bg-cream-dark text-slate-light',
  ochre: 'bg-ochre-bg text-ochre',
  success: 'bg-emerald-50 text-success',
  muted: 'bg-cream-darker text-slate-lighter',
};

export function Tag({
  variant = 'default',
  children,
}: {
  variant?: TagVariant;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
