import type { Candidate, JobPosting } from '@/types/domain';

export interface CandidateSuggestionsData {
  candidates: Candidate[];
  jobs: Pick<JobPosting, 'id' | 'title'>[];
}
