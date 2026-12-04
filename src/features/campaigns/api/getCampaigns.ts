import { campaigns } from '@/data/campaigns';
import { respond } from '@/lib/demo-api';
import type { Campaign } from '@/types/domain';

export function getCampaigns(): Promise<Campaign[]> {
  return respond(campaigns);
}
