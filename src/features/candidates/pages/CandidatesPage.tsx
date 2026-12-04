import { UsersRound } from 'lucide-react';
import { useState } from 'react';
import { useLoaderData, useSearchParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Select } from '@/components/ui/Select';
import { CandidateCard } from '../components/CandidateCard';
import { CandidateProfileModal } from '../components/CandidateProfileModal';
import type { CandidateSuggestionsData } from '../types';

const ALL_JOBS = 'all';

export function CandidatesPage() {
  const { candidates, jobs } = useLoaderData<CandidateSuggestionsData>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [shortlist, setShortlist] = useState<ReadonlySet<string>>(new Set());
  const [profileId, setProfileId] = useState<string | null>(null);

  const jobId = searchParams.get('job') ?? ALL_JOBS;
  const visible =
    jobId === ALL_JOBS ? candidates : candidates.filter((candidate) => candidate.jobId === jobId);
  const jobTitles = new Map(jobs.map((job) => [job.id, job.title]));
  const jobOptions = [
    { value: ALL_JOBS, label: 'All jobs' },
    ...jobs.map((job) => ({ value: job.id, label: job.title })),
  ];

  const profile = candidates.find((candidate) => candidate.id === profileId) ?? null;

  const toggleShortlist = (id: string) => {
    setShortlist((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  };

  return (
    <>
      <PageHeader
        title="Candidate suggestions"
        description="AI-ranked candidates for your open roles, best match first."
        actions={
          <Select
            aria-label="Filter by job"
            options={jobOptions}
            value={jobId}
            onChange={(event) => {
              setSearchParams(event.target.value === ALL_JOBS ? {} : { job: event.target.value });
            }}
            className="w-full sm:w-64"
          />
        }
      />
      {visible.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              jobTitle={jobTitles.get(candidate.jobId) ?? 'Unknown role'}
              shortlisted={shortlist.has(candidate.id)}
              onToggleShortlist={() => {
                toggleShortlist(candidate.id);
              }}
              onViewProfile={() => {
                setProfileId(candidate.id);
              }}
            />
          ))}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon={UsersRound}
            title="No suggestions for this job yet"
            description="Candidates appear here once applicants have been matched against the role."
          />
        </Card>
      )}
      <CandidateProfileModal
        candidate={profile}
        jobTitle={profile ? (jobTitles.get(profile.jobId) ?? 'Unknown role') : ''}
        shortlisted={profile ? shortlist.has(profile.id) : false}
        onToggleShortlist={() => {
          if (profile) toggleShortlist(profile.id);
        }}
        onClose={() => {
          setProfileId(null);
        }}
      />
    </>
  );
}
