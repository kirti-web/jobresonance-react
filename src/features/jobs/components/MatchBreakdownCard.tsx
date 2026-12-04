import { CircleCheck, CircleDashed } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { scoreTone } from '@/lib/tones';
import type { JobMatch, MatchBreakdown } from '@/types/domain';

const factors: { key: keyof MatchBreakdown; label: string }[] = [
  { key: 'skills', label: 'Skills' },
  { key: 'experience', label: 'Experience' },
  { key: 'education', label: 'Education' },
  { key: 'location', label: 'Location & work mode' },
];

export function MatchBreakdownCard({ match }: { match: JobMatch }) {
  return (
    <Card>
      <CardHeader title="Your match" description="How your resume compares to this role" />
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <ScoreRing score={match.score} size="lg" />
          <p className="text-sm text-muted">{match.summary}</p>
        </div>

        <dl className="space-y-3">
          {factors.map(({ key, label }) => (
            <div key={key}>
              <div className="mb-1 flex justify-between text-sm">
                <dt className="text-muted">{label}</dt>
                <dd className="font-medium text-fg">{match.breakdown[key]}%</dd>
              </div>
              <ProgressBar
                value={match.breakdown[key]}
                label={`${label} match`}
                tone={scoreTone(match.breakdown[key])}
              />
            </div>
          ))}
        </dl>

        <div className="space-y-2 text-sm">
          {match.matchedSkills.map((skill) => (
            <p key={skill} className="flex items-center gap-2 text-fg">
              <CircleCheck aria-hidden className="size-4 text-success" />
              {skill}
            </p>
          ))}
          {match.missingSkills.map((skill) => (
            <p key={skill} className="flex items-center gap-2 text-muted">
              <CircleDashed aria-hidden className="size-4" />
              {skill} <span className="text-xs">(gap)</span>
            </p>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
