import { Link } from 'react-router';
import { Badge } from '@/components/ui/Badge';
import { DataTable, type Column } from '@/components/ui/DataTable';
import { paths } from '@/config/routes';
import { formatDate, formatSalaryRange } from '@/lib/format';
import { jobPostingStatusMeta } from '@/lib/tones';
import type { JobPosting } from '@/types/domain';

const columns: Column<JobPosting>[] = [
  {
    key: 'title',
    header: 'Job',
    className: 'min-w-60',
    cell: (posting) => (
      <div>
        <p className="font-medium text-fg">{posting.title}</p>
        <p className="text-xs text-muted">
          {posting.location} · {posting.workMode} · {posting.jobType}
        </p>
      </div>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    cell: ({ status }) => (
      <Badge tone={jobPostingStatusMeta[status].tone}>{jobPostingStatusMeta[status].label}</Badge>
    ),
  },
  {
    key: 'salary',
    header: 'Salary',
    className: 'whitespace-nowrap',
    cell: (posting) => formatSalaryRange(posting.salary),
  },
  {
    key: 'applicants',
    header: 'Applicants',
    className: 'text-right',
    cell: (posting) => <span className="font-semibold">{posting.applicants}</span>,
  },
  {
    key: 'closing',
    header: 'Closes',
    className: 'whitespace-nowrap',
    cell: (posting) => formatDate(posting.closingAt),
  },
  {
    key: 'actions',
    header: 'Actions',
    className: 'text-right',
    cell: (posting) => (
      <Link
        to={`${paths.candidates}?job=${posting.id}`}
        className="text-sm font-medium text-primary hover:underline"
      >
        Candidates
      </Link>
    ),
  },
];

export function PostingsTable({ postings }: { postings: JobPosting[] }) {
  return (
    <DataTable
      caption="Job postings"
      columns={columns}
      rows={postings}
      getRowKey={(posting) => posting.id}
    />
  );
}
