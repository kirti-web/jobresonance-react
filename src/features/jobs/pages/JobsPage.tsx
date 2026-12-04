import { BriefcaseBusiness, Plus } from 'lucide-react';
import { useState } from 'react';
import { useLoaderData } from 'react-router';
import { toast } from 'sonner';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { Modal } from '@/components/ui/Modal';
import { SearchInput } from '@/components/ui/SearchInput';
import { siteConfig } from '@/config/site';
import { jobPostingStatusMeta } from '@/lib/tones';
import type { JobPosting, JobPostingStatus } from '@/types/domain';
import { createJobPosting } from '../api/jobPostings';
import { CreateJobForm } from '../components/CreateJobForm';
import { PostingsTable } from '../components/PostingsTable';
import type { JobDraft } from '../types';

type StatusFilter = JobPostingStatus | 'all';

const statuses: JobPostingStatus[] = ['published', 'draft', 'closed'];

export function JobsPage() {
  const initialPostings = useLoaderData<JobPosting[]>();
  const [postings, setPostings] = useState(initialPostings);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [creating, setCreating] = useState(false);

  const term = query.trim().toLowerCase();
  const visible = postings.filter(
    (posting) =>
      (status === 'all' || posting.status === status) &&
      `${posting.title} ${posting.location}`.toLowerCase().includes(term),
  );
  const filterOptions = [
    { value: 'all' as const, label: 'All', count: postings.length },
    ...statuses.map((value) => ({
      value,
      label: jobPostingStatusMeta[value].label,
      count: postings.filter((posting) => posting.status === value).length,
    })),
  ];

  const handleCreate = async (draft: JobDraft) => {
    const posting = await createJobPosting(draft);
    setPostings((current) => [posting, ...current]);
    setCreating(false);
    toast.success(`"${posting.title}" created`, { description: siteConfig.demoNotice });
  };

  return (
    <>
      <PageHeader
        title="Jobs"
        description="Manage your job postings and track applicant volume."
        actions={
          <Button
            onClick={() => {
              setCreating(true);
            }}
          >
            <Plus aria-hidden className="size-4" /> Create job
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
          <FilterTabs
            label="Filter by status"
            options={filterOptions}
            value={status}
            onChange={setStatus}
          />
          <SearchInput
            aria-label="Search jobs"
            placeholder="Search by title or location"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
            className="md:w-72"
          />
        </div>
        {visible.length > 0 ? (
          <PostingsTable postings={visible} />
        ) : (
          <EmptyState
            icon={BriefcaseBusiness}
            title="No jobs match your filters"
            description="Try a different search term or status."
          />
        )}
      </Card>

      <Modal
        open={creating}
        onClose={() => {
          setCreating(false);
        }}
        title="Create job"
        description="Publish a new role to start receiving AI-matched candidates."
      >
        <CreateJobForm
          onSubmit={(draft) => void handleCreate(draft)}
          onCancel={() => {
            setCreating(false);
          }}
        />
      </Modal>
    </>
  );
}
