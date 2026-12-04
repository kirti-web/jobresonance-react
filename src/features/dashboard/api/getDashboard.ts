import { applications } from '@/data/applications';
import { campaigns } from '@/data/campaigns';
import { jobs } from '@/data/jobs';
import { jobMatches } from '@/data/matches';
import { hiringPipeline, jobPostings } from '@/data/postings';
import { respond } from '@/lib/demo-api';
import type { ApplicationStatus } from '@/types/domain';
import type { Role } from '@/types/session';
import type {
  DashboardData,
  RecommendedJob,
  RecruiterDashboardData,
  SeekerDashboardData,
} from '../types';

const byNewest = <T extends { postedAt: string }>(a: T, b: T) =>
  b.postedAt.localeCompare(a.postedAt);

function seekerDashboard(): SeekerDashboardData {
  const recommended = jobs
    .flatMap<RecommendedJob>(({ id, title, company, location, workMode, salary }) => {
      const match = jobMatches.find((item) => item.jobId === id);
      if (!match) return [];
      const applied = applications.some((item) => item.jobId === id);
      return [{ id, title, company, location, workMode, salary, score: match.score, applied }];
    })
    .toSorted((a, b) => b.score - a.score)
    .slice(0, 4);
  const count = (status: ApplicationStatus) =>
    applications.filter((item) => item.status === status).length;

  return {
    role: 'job_seeker',
    stats: {
      applications: applications.length,
      interviews: count('interview'),
      offers: count('offer'),
      averageMatch: Math.round(
        recommended.reduce((sum, job) => sum + job.score, 0) / Math.max(recommended.length, 1),
      ),
    },
    recommended,
    recentApplications: applications
      .toSorted((a, b) => b.appliedAt.localeCompare(a.appliedAt))
      .slice(0, 5),
  };
}

function recruiterDashboard(): RecruiterDashboardData {
  return {
    role: 'recruiter',
    stats: {
      openJobs: jobPostings.filter((posting) => posting.status === 'published').length,
      applicants: jobPostings.reduce((sum, posting) => sum + posting.applicants, 0),
      interviewing: hiringPipeline.find((stage) => stage.stage === 'Interview')?.count ?? 0,
      activeCampaigns: campaigns.filter((campaign) => campaign.status === 'active').length,
    },
    pipeline: hiringPipeline,
    recentPostings: jobPostings.toSorted(byNewest).slice(0, 4),
  };
}

export function getDashboard(role: Role): Promise<DashboardData> {
  return respond(role === 'job_seeker' ? seekerDashboard() : recruiterDashboard());
}
