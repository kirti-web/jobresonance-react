import { Megaphone, Plus } from 'lucide-react';
import { useState } from 'react';
import { useLoaderData } from 'react-router';
import { toast } from 'sonner';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { siteConfig } from '@/config/site';
import { campaignStatusMeta } from '@/lib/tones';
import type { Campaign, CampaignStatus } from '@/types/domain';
import { CampaignCard } from '../components/CampaignCard';

type StatusFilter = CampaignStatus | 'all';

const statuses: CampaignStatus[] = ['active', 'paused', 'completed', 'draft'];

export function CampaignsPage() {
  const campaigns = useLoaderData<Campaign[]>();
  const [filter, setFilter] = useState<StatusFilter>('all');

  const visible = filter === 'all' ? campaigns : campaigns.filter((item) => item.status === filter);
  const options = [
    { value: 'all' as const, label: 'All', count: campaigns.length },
    ...statuses.map((status) => ({
      value: status,
      label: campaignStatusMeta[status].label,
      count: campaigns.filter((item) => item.status === status).length,
    })),
  ];

  return (
    <>
      <PageHeader
        title="Interview campaigns"
        description="AI-led screening interviews sent to shortlisted candidates."
        actions={
          <Button onClick={() => toast(siteConfig.demoNotice)}>
            <Plus aria-hidden className="size-4" /> New campaign
          </Button>
        }
      />
      <div className="mb-4">
        <FilterTabs
          label="Filter by status"
          options={options}
          value={filter}
          onChange={setFilter}
        />
      </div>
      {visible.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon={Megaphone}
            title="No campaigns with this status"
            description="Choose another filter or start a new campaign."
          />
        </Card>
      )}
    </>
  );
}
