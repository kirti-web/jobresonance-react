import type { SalaryRange } from '@/types/domain';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const compactCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 0,
});

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

export function formatMonthRange(start: string, end: string | null): string {
  const to = end ? monthFormatter.format(new Date(end)) : 'Present';
  return `${monthFormatter.format(new Date(start))} - ${to}`;
}

export function formatSalaryRange({ min, max }: SalaryRange): string {
  return `${compactCurrency.format(min)} - ${compactCurrency.format(max)}`;
}

export function formatExperience({ min, max }: { min: number; max: number }): string {
  return max > min ? `${min}-${max} yrs` : `${min}+ yrs`;
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}
