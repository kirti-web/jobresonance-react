import { Award } from 'lucide-react';
import { useLoaderData } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { formatDate, formatSalaryRange } from '@/lib/format';
import type { SeekerProfile } from '@/types/domain';
import { DetailList } from '../components/DetailList';
import { ProfileHeader } from '../components/ProfileHeader';

export function ProfilePage() {
  const profile = useLoaderData<SeekerProfile>();
  const user = useCurrentUser();

  return (
    <>
      <PageHeader title="Profile" description="How recruiters see you on the platform." />
      <div className="space-y-6">
        <ProfileHeader user={user} profile={profile} />
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader title="About" />
            <CardContent className="text-sm leading-relaxed text-fg">{profile.about}</CardContent>
          </Card>
          <Card>
            <CardHeader title="Contact" />
            <CardContent>
              <DetailList
                items={[
                  { label: 'Email', value: user.email },
                  { label: 'Phone', value: profile.phone },
                  { label: 'Location', value: profile.location },
                ]}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader title="Job preferences" />
            <CardContent>
              <DetailList
                items={[
                  {
                    label: 'Desired roles',
                    value: (
                      <span className="flex flex-wrap gap-1.5">
                        {profile.desiredRoles.map((role) => (
                          <Badge key={role} tone="primary">
                            {role}
                          </Badge>
                        ))}
                      </span>
                    ),
                  },
                  { label: 'Work modes', value: profile.workModes.join(', ') },
                  {
                    label: 'Salary expectation',
                    value: formatSalaryRange(profile.salaryExpectation),
                  },
                  { label: 'Available from', value: formatDate(profile.availableFrom) },
                ]}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader title="Certifications" />
            <CardContent className="space-y-4">
              {profile.certifications.map((certification) => (
                <div key={certification.name} className="flex gap-3">
                  <Award aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-fg">{certification.name}</p>
                    <p className="text-xs text-muted">
                      {certification.issuer} · {certification.year}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
