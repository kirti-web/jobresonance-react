import type { Role, User } from '@/types/session';

export const demoUsers: Record<Role, User> = {
  job_seeker: {
    id: 'usr_seeker_01',
    name: 'Maya Okafor',
    email: 'maya.okafor@example.com',
    title: 'Senior Frontend Engineer',
  },
  recruiter: {
    id: 'usr_recruiter_01',
    name: 'Daniel Reyes',
    email: 'daniel.reyes@example.com',
    title: 'Talent Lead, Hudson Analytics',
  },
};
