import type { ApplicationStatus, CampaignStatus, JobPostingStatus } from '@/types/domain';

export type Tone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'accent';

interface StatusMeta {
  label: string;
  tone: Tone;
}

export const applicationStatusMeta: Record<ApplicationStatus, StatusMeta> = {
  applied: { label: 'Applied', tone: 'primary' },
  in_review: { label: 'In review', tone: 'info' },
  interview: { label: 'Interview', tone: 'accent' },
  offer: { label: 'Offer', tone: 'success' },
  rejected: { label: 'Not selected', tone: 'danger' },
};

export const jobPostingStatusMeta: Record<JobPostingStatus, StatusMeta> = {
  published: { label: 'Published', tone: 'success' },
  draft: { label: 'Draft', tone: 'neutral' },
  closed: { label: 'Closed', tone: 'danger' },
};

export const campaignStatusMeta: Record<CampaignStatus, StatusMeta> = {
  active: { label: 'Active', tone: 'success' },
  paused: { label: 'Paused', tone: 'warning' },
  completed: { label: 'Completed', tone: 'primary' },
  draft: { label: 'Draft', tone: 'neutral' },
};

export function scoreTone(score: number): Tone {
  if (score >= 80) return 'success';
  if (score >= 60) return 'primary';
  if (score >= 40) return 'warning';
  return 'danger';
}
