import { applications } from '@/data/applications';
import { respond } from '@/lib/demo-api';
import type { Application } from '@/types/domain';

export function getApplications(): Promise<Application[]> {
  const newestFirst = applications.toSorted((a, b) => b.appliedAt.localeCompare(a.appliedAt));
  return respond(newestFirst);
}
