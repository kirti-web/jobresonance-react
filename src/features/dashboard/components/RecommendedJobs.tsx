import { ChevronRight, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader } from '@/components/ui/Card';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { paths } from '@/config/routes';
import { formatSalaryRange } from '@/lib/format';
import type { RecommendedJob } from '../types';

export function RecommendedJobs({ jobs }: { jobs: RecommendedJob[] }) {
  return (
    <Card>
      <CardHeader
        title="Recommended for you"
        description="Ranked by AI match against your resume"
        action={<Sparkles aria-hidden className="size-5 text-accent" />}
      />
      <ul className="divide-y divide-border">
        {jobs.map((job) => (
          <li key={job.id}>
            <Link
              to={paths.jobDetails(job.id)}
              className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-2/60"
            >
              <Avatar name={job.company} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-fg">{job.title}</p>
                <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted">
                  <span>{job.company}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin aria-hidden className="size-3" /> {job.location}
                  </span>
                  <span className="hidden sm:inline">{formatSalaryRange(job.salary)}</span>
                </p>
              </div>
              {job.applied && (
                <Badge tone="success" className="hidden sm:inline-flex">
                  Applied
                </Badge>
              )}
              <ScoreRing score={job.score} />
              <ChevronRight aria-hidden className="hidden size-4 text-muted sm:block" />
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}
