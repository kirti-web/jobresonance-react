import { applications } from '@/data/applications';
import { jobs } from '@/data/jobs';
import { jobMatches } from '@/data/matches';
import { NotFoundError, respond } from '@/lib/demo-api';
import type { JobDetailsData } from '../types';

export function getJobDetails(jobId: string): Promise<JobDetailsData> {
  const job = jobs.find((item) => item.id === jobId);
  const match = jobMatches.find((item) => item.jobId === jobId);
  if (!job || !match) {
    return Promise.reject(new NotFoundError(`Job "${jobId}" was not found.`));
  }
  const application = applications.find((item) => item.jobId === jobId) ?? null;
  return respond({ job, match, application });
}
