import { jobPostings, recruiterCompany } from '@/data/postings';
import { respond } from '@/lib/demo-api';
import type { JobPosting } from '@/types/domain';
import type { JobDraft } from '../types';

const DAY_MS = 24 * 60 * 60 * 1000;

export function getJobPostings(): Promise<JobPosting[]> {
  return respond(jobPostings);
}

export function createJobPosting(draft: JobDraft): Promise<JobPosting> {
  const now = Date.now();
  return respond({
    ...draft,
    id: `pst_${crypto.randomUUID().slice(0, 8)}`,
    company: recruiterCompany,
    applicants: 0,
    postedAt: new Date(now).toISOString(),
    closingAt: new Date(now + 30 * DAY_MS).toISOString(),
  });
}
