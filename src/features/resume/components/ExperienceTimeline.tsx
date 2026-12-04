import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { formatMonthRange } from '@/lib/format';
import type { ExperienceEntry } from '@/types/domain';

export function ExperienceTimeline({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <Card>
      <CardHeader title="Experience" />
      <CardContent>
        <ol className="relative space-y-6 border-l border-border pl-6">
          {entries.map((entry) => (
            <li key={entry.id} className="relative">
              <span
                aria-hidden
                className="absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-primary ring-4 ring-surface"
              />
              <h3 className="font-semibold text-fg">{entry.title}</h3>
              <p className="text-sm text-muted">
                {entry.company} · {entry.location}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {formatMonthRange(entry.startDate, entry.endDate)}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-fg marker:text-muted">
                {entry.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
