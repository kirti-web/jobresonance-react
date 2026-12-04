import type { Resume } from '@/types/domain';

export const resume: Resume = {
  fileName: 'maya-okafor-resume.pdf',
  uploadedAt: '2026-10-10T15:32:00Z',
  summary:
    'Senior frontend engineer with seven years of experience building accessible, high-performance React applications. Led the design system at a health-tech scale-up, cut bundle size by 38% and mentored a team of five engineers.',
  skills: [
    { category: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Node.js'] },
    {
      category: 'Frameworks',
      items: ['React', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Vite'],
    },
    {
      category: 'Practices',
      items: ['Accessibility', 'Design Systems', 'Testing', 'CI/CD', 'Performance'],
    },
  ],
  experience: [
    {
      id: 'exp_1',
      company: 'Lakeside Care',
      title: 'Senior Frontend Engineer',
      location: 'Austin, TX',
      startDate: '2023-03-01T00:00:00Z',
      endDate: null,
      highlights: [
        'Led a 40-component design system adopted by four product teams',
        'Reduced main bundle size by 38% through route-level code splitting',
        'Raised accessibility audit score from 71 to 98 across the patient portal',
      ],
    },
    {
      id: 'exp_2',
      company: 'City Courier',
      title: 'Frontend Engineer',
      location: 'Denver, CO',
      startDate: '2020-06-01T00:00:00Z',
      endDate: '2023-02-01T00:00:00Z',
      highlights: [
        'Built a real-time shipment tracking dashboard used by 2,000+ merchants',
        'Introduced component testing with Testing Library and visual regression checks',
      ],
    },
    {
      id: 'exp_3',
      company: 'Main Street Studio',
      title: 'Web Developer',
      location: 'Denver, CO',
      startDate: '2018-08-01T00:00:00Z',
      endDate: '2020-05-01T00:00:00Z',
      highlights: ['Delivered 15+ marketing and e-commerce sites for agency clients'],
    },
  ],
  education: [
    {
      id: 'edu_1',
      institution: 'University of Colorado',
      degree: 'B.S. Computer Science',
      startYear: 2014,
      endYear: 2018,
    },
  ],
};
