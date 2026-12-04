import type { JobMatch } from '@/types/domain';

export const jobMatches: JobMatch[] = [
  {
    jobId: 'job_101',
    score: 92,
    breakdown: { skills: 95, experience: 90, education: 85, location: 96 },
    matchedSkills: ['React', 'TypeScript', 'Accessibility', 'Design Systems', 'Testing'],
    missingSkills: [],
    summary:
      'Strong alignment: seven years of React and a track record leading design-system work closely mirror this role.',
  },
  {
    jobId: 'job_102',
    score: 84,
    breakdown: { skills: 82, experience: 88, education: 85, location: 100 },
    matchedSkills: ['React', 'TypeScript', 'Vite', 'CI/CD'],
    missingSkills: ['Monorepos'],
    summary:
      'Great platform fit. Hands-on monorepo tooling experience would make this a top match.',
  },
  {
    jobId: 'job_103',
    score: 71,
    breakdown: { skills: 64, experience: 80, education: 85, location: 60 },
    matchedSkills: ['React', 'Node.js', 'GraphQL'],
    missingSkills: ['PostgreSQL', 'AWS'],
    summary:
      'Solid frontend overlap; backend depth in PostgreSQL and AWS is lighter than requested.',
  },
  {
    jobId: 'job_104',
    score: 63,
    breakdown: { skills: 55, experience: 78, education: 85, location: 40 },
    matchedSkills: ['React', 'TypeScript', 'D3.js'],
    missingSkills: ['WebGL', 'Canvas'],
    summary: 'Relevant charting experience, but the role is on-site and leans on WebGL rendering.',
  },
  {
    jobId: 'job_105',
    score: 78,
    breakdown: { skills: 76, experience: 92, education: 85, location: 90 },
    matchedSkills: ['React', 'Next.js', 'TypeScript', 'Product Thinking'],
    missingSkills: ['Prisma'],
    summary:
      'Experience level and product focus match well; contract terms may differ from your preferences.',
  },
  {
    jobId: 'job_106',
    score: 48,
    breakdown: { skills: 40, experience: 70, education: 85, location: 55 },
    matchedSkills: ['TypeScript'],
    missingSkills: ['React Native', 'iOS', 'Android', 'Expo'],
    summary: 'Limited native mobile experience compared with the core requirements.',
  },
  {
    jobId: 'job_107',
    score: 88,
    breakdown: { skills: 90, experience: 82, education: 85, location: 70 },
    matchedSkills: ['React', 'TypeScript', 'Performance', 'Mentoring'],
    missingSkills: ['Architecture'],
    summary: 'Excellent technical fit; staff-level scope is a step up from your current role.',
  },
  {
    jobId: 'job_108',
    score: 86,
    breakdown: { skills: 88, experience: 84, education: 85, location: 100 },
    matchedSkills: ['React', 'Design Systems', 'Storybook', 'Accessibility'],
    missingSkills: ['Figma'],
    summary: 'Your component-library work maps directly onto this design-systems role.',
  },
];
