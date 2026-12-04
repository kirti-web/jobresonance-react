import type { JobPostingStatus, JobType, WorkMode } from '@/types/domain';
import type { JobFormErrors, JobFormResult, JobFormValues } from '../types';

export const workModes: readonly WorkMode[] = ['Remote', 'Hybrid', 'On-site'];
export const jobTypes: readonly JobType[] = ['Full-time', 'Part-time', 'Contract'];
export const draftStatuses: readonly JobPostingStatus[] = ['published', 'draft'];

export const emptyJobForm: JobFormValues = {
  title: '',
  location: '',
  workMode: 'Remote',
  jobType: 'Full-time',
  salaryMin: '',
  salaryMax: '',
  skills: '',
  status: 'published',
};

const toAmount = (value: string) => (value.trim() === '' ? Number.NaN : Number(value));

export function parseJobForm(values: JobFormValues): JobFormResult {
  const errors: JobFormErrors = {};
  const title = values.title.trim();
  const location = values.location.trim();
  const salaryMin = toAmount(values.salaryMin);
  const salaryMax = toAmount(values.salaryMax);
  const requiredSkills = [
    ...new Set(
      values.skills
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean),
    ),
  ];
  const workMode = workModes.find((mode) => mode === values.workMode);
  const jobType = jobTypes.find((type) => type === values.jobType);
  const status = draftStatuses.find((option) => option === values.status);

  if (title.length < 3) errors.title = 'Enter a title of at least 3 characters.';
  if (!location) errors.location = 'Location is required.';
  if (!Number.isInteger(salaryMin) || salaryMin <= 0)
    errors.salaryMin = 'Enter a positive whole number.';
  if (!Number.isInteger(salaryMax) || salaryMax <= 0)
    errors.salaryMax = 'Enter a positive whole number.';
  else if (salaryMax < salaryMin) errors.salaryMax = 'Maximum must be at least the minimum.';
  if (requiredSkills.length === 0) errors.skills = 'Add at least one skill.';
  if (!workMode) errors.workMode = 'Choose a work mode.';
  if (!jobType) errors.jobType = 'Choose a job type.';
  if (!status) errors.status = 'Choose a status.';

  if (!workMode || !jobType || !status || Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      title,
      location,
      workMode,
      jobType,
      status,
      requiredSkills,
      salary: { min: salaryMin, max: salaryMax, currency: 'USD' },
    },
  };
}
