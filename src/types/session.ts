export type Role = 'job_seeker' | 'recruiter';

export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  name: string;
  email: string;
  title: string;
}
