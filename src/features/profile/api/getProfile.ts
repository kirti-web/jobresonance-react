import { seekerProfile } from '@/data/profile';
import { respond } from '@/lib/demo-api';
import type { SeekerProfile } from '@/types/domain';

export function getProfile(): Promise<SeekerProfile> {
  return respond(seekerProfile);
}
