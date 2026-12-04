import { cn } from '@/lib/cn';
import { scoreTone } from '@/lib/tones';
import { toneText } from './styles';

const sizes = {
  sm: { box: 44, stroke: 4, text: 'text-xs' },
  lg: { box: 96, stroke: 8, text: 'text-2xl' },
} as const;

interface ScoreRingProps {
  score: number;
  size?: keyof typeof sizes;
  label?: string;
}

export function ScoreRing({ score, size = 'sm', label = 'match' }: ScoreRingProps) {
  const { box, stroke, text } = sizes[size];
  const radius = (box - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      role="img"
      aria-label={`${score}% ${label}`}
      className={cn('relative inline-flex shrink-0', toneText[scoreTone(score)])}
      style={{ width: box, height: box }}
    >
      <svg viewBox={`0 0 ${box} ${box}`} className="-rotate-90" aria-hidden>
        <circle
          cx={box / 2}
          cy={box / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          className="stroke-surface-2"
        />
        <circle
          cx={box / 2}
          cy={box / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - score / 100)}
        />
      </svg>
      <span className={cn('absolute inset-0 grid place-items-center font-bold', text)}>
        {score}%
      </span>
    </div>
  );
}
