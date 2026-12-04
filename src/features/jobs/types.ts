import type { Application, Job, JobMatch, JobPosting } from '@/types/domain';

export interface JobDetailsData {
  job: Job;
  match: JobMatch;
  application: Application | null;
}

export type JobFormField =
  'title' | 'location' | 'workMode' | 'jobType' | 'salaryMin' | 'salaryMax' | 'skills' | 'status';

export type JobFormValues = Record<JobFormField, string>;

export type JobFormErrors = Partial<Record<JobFormField, string>>;

export type JobDraft = Pick<
  JobPosting,
  'title' | 'location' | 'workMode' | 'jobType' | 'salary' | 'requiredSkills' | 'status'
>;

export type JobFormResult = { ok: true; data: JobDraft } | { ok: false; errors: JobFormErrors };
