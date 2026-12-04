import { MapPin, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { siteConfig } from '@/config/site';
import type { SeekerProfile } from '@/types/domain';
import type { User } from '@/types/session';

export function ProfileHeader({ user, profile }: { user: User; profile: SeekerProfile }) {
  return (
    <Card className="overflow-hidden">
      <div aria-hidden className="h-24 bg-linear-to-r from-primary to-accent" />
      <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <Avatar name={user.name} size="lg" className="-mt-8 ring-4 ring-surface" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-fg">{user.name}</h2>
              {profile.openToWork && <Badge tone="success">Open to work</Badge>}
            </div>
            <p className="text-sm text-muted">{profile.headline}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted">
              <MapPin aria-hidden className="size-3.5" /> {profile.location}
            </p>
          </div>
        </div>
        <Button variant="secondary" onClick={() => toast(siteConfig.demoNotice)}>
          <Pencil aria-hidden className="size-4" /> Edit profile
        </Button>
      </div>
    </Card>
  );
}
