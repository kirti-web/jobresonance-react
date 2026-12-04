import { CalendarCheck, ClipboardList, Gauge, Trophy } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import type { SeekerDashboardData } from '../types';
import { RecentApplications } from './RecentApplications';
import { RecommendedJobs } from './RecommendedJobs';

export function SeekerDashboard({
  data,
  firstName,
}: {
  data: SeekerDashboardData;
  firstName: string;
}) {
  const { stats } = data;

  return (
    <>
      <PageHeader
        title={`Welcome back, ${firstName}`}
        description="Here is how your job search is going this week."
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Applications" value={stats.applications} icon={ClipboardList} />
        <StatCard label="Interviews" value={stats.interviews} icon={CalendarCheck} tone="accent" />
        <StatCard label="Offers" value={stats.offers} icon={Trophy} tone="success" />
        <StatCard label="Avg. match" value={`${stats.averageMatch}%`} icon={Gauge} tone="info" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <RecommendedJobs jobs={data.recommended} />
        </div>
        <div className="xl:col-span-2">
          <RecentApplications applications={data.recentApplications} />
        </div>
      </div>
    </>
  );
}
