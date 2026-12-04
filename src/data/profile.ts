import type { SeekerProfile } from '@/types/domain';

export const seekerProfile: SeekerProfile = {
  headline: 'Senior Frontend Engineer · React & Design Systems',
  location: 'Austin, TX',
  phone: '+1 (555) 014-2290',
  about:
    'I build interfaces that are fast, inclusive and a pleasure to maintain. Currently looking for a senior or staff role where I can shape frontend architecture and grow engineers.',
  availableFrom: '2026-12-01T00:00:00Z',
  openToWork: true,
  desiredRoles: ['Senior Frontend Engineer', 'Staff Engineer', 'Design Systems Lead'],
  workModes: ['Remote', 'Hybrid'],
  salaryExpectation: { min: 150000, max: 180000, currency: 'USD' },
  certifications: [
    {
      name: 'Certified Professional in Accessibility Core Competencies',
      issuer: 'IAAP',
      year: 2024,
    },
    { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: 2022 },
  ],
};
