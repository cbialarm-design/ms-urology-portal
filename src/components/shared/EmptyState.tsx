import type { ReactNode } from 'react';

export function EmptyState({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <div className="text-slate-lighter mb-4">{icon}</div>
      <h3 className="text-lg font-serif text-navy mb-2">{title}</h3>
      <p className="text-sm text-slate-lighter max-w-sm">{description}</p>
    </div>
  );
}
