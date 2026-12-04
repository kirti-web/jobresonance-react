export const paths = {
  root: '/',
  login: '/login',
  dashboard: '/dashboard',
  jobs: '/jobs',
  jobDetails: (jobId: string) => `/jobs/${jobId}`,
  applications: '/applications',
  resume: '/resume',
  profile: '/profile',
  candidates: '/candidates',
  campaigns: '/campaigns',
  settings: '/settings',
} as const;
