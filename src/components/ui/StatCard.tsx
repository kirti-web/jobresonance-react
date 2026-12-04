import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tones';
import { Card } from './Card';
import { toneSoft } from './styles';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: Tone;
  hint?: string;
}

export function StatCard({ label, value, icon: Icon, tone = 'primary', hint }: StatCardProps) {
  return (
    <Card className="flex items-center gap-4 p-4 sm:p-5">
      <span className={cn('rounded-lg p-2.5', toneSoft[tone])}>
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-2xl font-bold text-fg">{value}</p>
        <p className="text-xs font-medium text-muted">
          {label}
          {hint && <span className="text-muted/80"> · {hint}</span>}
        </p>
      </div>
    </Card>
  );
}
