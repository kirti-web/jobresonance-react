import { CalendarDays, ListChecks, Megaphone, Target } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { formatDate } from '@/lib/format';
import { campaignStatusMeta } from '@/lib/tones';
import type { Campaign } from '@/types/domain';

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const status = campaignStatusMeta[campaign.status];
  const percent =
    campaign.invited > 0 ? Math.round((campaign.completed / campaign.invited) * 100) : 0;

  return (
    <Card className="flex flex-col">
      <div className="flex items-start gap-3 border-b border-border p-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-info-soft text-info">
          <Megaphone aria-hidden className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-sm font-semibold text-fg">{campaign.name}</h3>
          <p className="truncate text-sm text-muted">{campaign.jobTitle}</p>
        </div>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>

      <div className="flex-1 space-y-4 p-5">
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2.5">
            <dt className="flex items-center gap-1 text-xs text-muted">
              <ListChecks aria-hidden className="size-3.5" /> Questions
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-fg">{campaign.questionCount}</dd>
          </div>
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2.5">
            <dt className="flex items-center gap-1 text-xs text-muted">
              <Target aria-hidden className="size-3.5" /> Avg. score
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-fg">
              {campaign.averageScore === null ? '-' : `${campaign.averageScore}%`}
            </dd>
          </div>
        </dl>
        <div>
          <div className="mb-1.5 flex justify-between text-xs">
            <span className="text-muted">Interviews completed</span>
            <span className="font-medium text-fg">
              {campaign.completed}/{campaign.invited} · {percent}%
            </span>
          </div>
          <ProgressBar
            value={campaign.completed}
            max={campaign.invited}
            label={`${campaign.name} completion`}
            tone={status.tone === 'neutral' ? 'primary' : status.tone}
          />
        </div>
      </div>

      <p className="flex items-center gap-1.5 border-t border-border px-5 py-3 text-xs text-muted">
        <CalendarDays aria-hidden className="size-3.5" />
        {formatDate(campaign.startsAt)} - {formatDate(campaign.endsAt)}
      </p>
    </Card>
  );
}
