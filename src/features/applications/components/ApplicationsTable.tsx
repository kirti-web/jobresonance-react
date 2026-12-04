import { Link } from 'react-router';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { DataTable, type Column } from '@/components/ui/DataTable';
import { paths } from '@/config/routes';
import { formatDate } from '@/lib/format';
import { applicationStatusMeta, scoreTone } from '@/lib/tones';
import type { Application } from '@/types/domain';

const columns: Column<Application>[] = [
  {
    key: 'job',
    header: 'Job',
    className: 'min-w-60',
    cell: (application) => (
      <div className="flex items-center gap-3">
        <Avatar name={application.company} size="sm" />
        <div>
          <p className="font-medium text-fg">{application.jobTitle}</p>
          <p className="text-xs text-muted">{application.company}</p>
        </div>
      </div>
    ),
  },
  {
    key: 'applied',
    header: 'Applied',
    className: 'whitespace-nowrap',
    cell: (application) => formatDate(application.appliedAt),
  },
  {
    key: 'match',
    header: 'Match',
    cell: ({ matchScore }) => <Badge tone={scoreTone(matchScore)}>{matchScore}%</Badge>,
  },
  {
    key: 'status',
    header: 'Status',
    cell: ({ status }) => (
      <Badge tone={applicationStatusMeta[status].tone}>{applicationStatusMeta[status].label}</Badge>
    ),
  },
  {
    key: 'actions',
    header: 'Actions',
    className: 'text-right',
    cell: (application) => (
      <Link
        to={paths.jobDetails(application.jobId)}
        className="text-sm font-medium text-primary hover:underline"
      >
        View job
      </Link>
    ),
  },
];

export function ApplicationsTable({ applications }: { applications: Application[] }) {
  return (
    <DataTable
      caption="Your job applications"
      columns={columns}
      rows={applications}
      getRowKey={(application) => application.id}
    />
  );
}
