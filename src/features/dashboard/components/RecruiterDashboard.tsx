import { BriefcaseBusiness, Megaphone, UsersRound, Video } from 'lucide-react';
import { Link } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { buttonStyles } from '@/components/ui/styles';
import { paths } from '@/config/routes';
import type { RecruiterDashboardData } from '../types';
import { PipelineChart } from './PipelineChart';
import { RecentPostings } from './RecentPostings';

export function RecruiterDashboard({
  data,
  firstName,
}: {
  data: RecruiterDashboardData;
  firstName: string;
}) {
  const { stats } = data;

  return (
    <>
      <PageHeader
        title={`Good to see you, ${firstName}`}
        description="Your hiring activity across all open roles."
        actions={
          <Link to={paths.candidates} className={buttonStyles()}>
            <UsersRound aria-hidden className="size-4" /> Review candidates
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Open jobs" value={stats.openJobs} icon={BriefcaseBusiness} />
        <StatCard label="Applicants" value={stats.applicants} icon={UsersRound} tone="info" />
        <StatCard label="Interviewing" value={stats.interviewing} icon={Video} tone="accent" />
        <StatCard
          label="Active campaigns"
          value={stats.activeCampaigns}
          icon={Megaphone}
          tone="success"
        />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <PipelineChart pipeline={data.pipeline} />
        </div>
        <div className="xl:col-span-2">
          <RecentPostings postings={data.recentPostings} />
        </div>
      </div>
    </>
  );
}
