import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tones';
import { toneSolid } from './styles';

interface ProgressBarProps {
  value: number;
  max?: number;
  label: string;
  tone?: Tone;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  tone = 'primary',
  className,
}: ProgressBarProps) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-surface-2', className)}
    >
      <div
        className={cn('h-full rounded-full transition-[width]', toneSolid[tone])}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
