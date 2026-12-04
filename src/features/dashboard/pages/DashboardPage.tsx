import { useLoaderData } from 'react-router';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { RecruiterDashboard } from '../components/RecruiterDashboard';
import { SeekerDashboard } from '../components/SeekerDashboard';
import type { DashboardData } from '../types';

export function DashboardPage() {
  const data = useLoaderData<DashboardData>();
  const firstName = useCurrentUser().name.split(' ')[0] ?? '';

  return data.role === 'job_seeker' ? (
    <SeekerDashboard data={data} firstName={firstName} />
  ) : (
    <RecruiterDashboard data={data} firstName={firstName} />
  );
}
