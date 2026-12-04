import type { Application, Job, JobPosting, PipelineStage } from '@/types/domain';

export interface RecommendedJob extends Pick<
  Job,
  'id' | 'title' | 'company' | 'location' | 'workMode' | 'salary'
> {
  score: number;
  applied: boolean;
}

export interface SeekerDashboardData {
  role: 'job_seeker';
  stats: { applications: number; interviews: number; offers: number; averageMatch: number };
  recommended: RecommendedJob[];
  recentApplications: Application[];
}

export interface RecruiterDashboardData {
  role: 'recruiter';
  stats: { openJobs: number; applicants: number; interviewing: number; activeCampaigns: number };
  pipeline: PipelineStage[];
  recentPostings: JobPosting[];
}

export type DashboardData = SeekerDashboardData | RecruiterDashboardData;
