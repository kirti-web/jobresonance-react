import { candidates } from '@/data/candidates';
import { jobPostings } from '@/data/postings';
import { respond } from '@/lib/demo-api';
import type { CandidateSuggestionsData } from '../types';

export function getCandidateSuggestions(): Promise<CandidateSuggestionsData> {
  const jobIds = new Set(candidates.map((candidate) => candidate.jobId));
  return respond({
    candidates: candidates.toSorted((a, b) => b.matchScore - a.matchScore),
    jobs: jobPostings
      .filter((posting) => jobIds.has(posting.id))
      .map(({ id, title }) => ({ id, title })),
  });
}
