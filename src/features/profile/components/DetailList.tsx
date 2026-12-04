import type { ReactNode } from 'react';

export function DetailList({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-border">
      {items.map(({ label, value }) => (
        <div key={label} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-3 sm:gap-4">
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="text-sm font-medium text-fg sm:col-span-2">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
