import { ClipboardList } from 'lucide-react';
import { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { buttonStyles } from '@/components/ui/styles';
import { paths } from '@/config/routes';
import { applicationStatusMeta } from '@/lib/tones';
import type { Application, ApplicationStatus } from '@/types/domain';
import { ApplicationsTable } from '../components/ApplicationsTable';

type StatusFilter = ApplicationStatus | 'all';

const statuses: ApplicationStatus[] = ['applied', 'in_review', 'interview', 'offer', 'rejected'];

export function ApplicationsPage() {
  const applications = useLoaderData<Application[]>();
  const [filter, setFilter] = useState<StatusFilter>('all');

  const visible =
    filter === 'all' ? applications : applications.filter((item) => item.status === filter);
  const options = [
    { value: 'all' as const, label: 'All', count: applications.length },
    ...statuses.map((status) => ({
      value: status,
      label: applicationStatusMeta[status].label,
      count: applications.filter((item) => item.status === status).length,
    })),
  ];

  return (
    <>
      <PageHeader title="Applications" description="Track every role you have applied to." />
      <Card>
        <div className="border-b border-border p-4">
          <FilterTabs
            label="Filter by status"
            options={options}
            value={filter}
            onChange={setFilter}
          />
        </div>
        {visible.length > 0 ? (
          <ApplicationsTable applications={visible} />
        ) : (
          <EmptyState
            icon={ClipboardList}
            title="No applications here yet"
            description="Applications with this status will appear here."
            action={
              <Link to={paths.dashboard} className={buttonStyles('secondary', 'sm')}>
                Browse recommended jobs
              </Link>
            }
          />
        )}
      </Card>
    </>
  );
}
