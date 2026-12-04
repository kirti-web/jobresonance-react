import { Link } from 'react-router';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader } from '@/components/ui/Card';
import { paths } from '@/config/routes';
import { formatDate } from '@/lib/format';
import { applicationStatusMeta } from '@/lib/tones';
import type { Application } from '@/types/domain';

export function RecentApplications({ applications }: { applications: Application[] }) {
  return (
    <Card>
      <CardHeader
        title="Recent applications"
        action={
          <Link
            to={paths.applications}
            className="text-sm font-medium text-primary hover:underline"
          >
            View all
          </Link>
        }
      />
      <ul className="divide-y divide-border">
        {applications.map(({ id, jobTitle, company, appliedAt, status }) => (
          <li key={id} className="flex items-center justify-between gap-3 px-5 py-3.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-fg">{jobTitle}</p>
              <p className="text-xs text-muted">
                {company} · {formatDate(appliedAt)}
              </p>
            </div>
            <Badge tone={applicationStatusMeta[status].tone}>
              {applicationStatusMeta[status].label}
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}
