import { Link } from 'react-router';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader } from '@/components/ui/Card';
import { paths } from '@/config/routes';
import { formatDate } from '@/lib/format';
import { jobPostingStatusMeta } from '@/lib/tones';
import type { JobPosting } from '@/types/domain';

export function RecentPostings({ postings }: { postings: JobPosting[] }) {
  return (
    <Card>
      <CardHeader
        title="Recent jobs"
        action={
          <Link to={paths.jobs} className="text-sm font-medium text-primary hover:underline">
            Manage jobs
          </Link>
        }
      />
      <ul className="divide-y divide-border">
        {postings.map(({ id, title, location, postedAt, applicants, status }) => (
          <li key={id} className="flex items-center justify-between gap-3 px-5 py-3.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-fg">{title}</p>
              <p className="text-xs text-muted">
                {location} · Posted {formatDate(postedAt)}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-sm font-semibold text-fg">
                {applicants}
                <span className="sr-only"> applicants</span>
              </span>
              <Badge tone={jobPostingStatusMeta[status].tone}>
                {jobPostingStatusMeta[status].label}
              </Badge>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
