import { useState, type SubmitEvent } from 'react';
import { useLoaderData } from 'react-router';
import { toast } from 'sonner';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { FormField } from '@/components/ui/FormField';
import { Select } from '@/components/ui/Select';
import { Switch } from '@/components/ui/Switch';
import { siteConfig } from '@/config/site';
import { useAppSelector } from '@/store/hooks';
import { selectRole } from '@/store/sessionSlice';
import { AppearanceSettings } from '../components/AppearanceSettings';
import type { MatchSensitivity, NotificationPreferences, SettingsData } from '../types';

const sensitivityOptions: { value: MatchSensitivity; label: string }[] = [
  { value: 'exploratory', label: 'Exploratory (more matches, looser fit)' },
  { value: 'balanced', label: 'Balanced (recommended)' },
  { value: 'strict', label: 'Strict (close matches only)' },
];

export function SettingsPage() {
  const initial = useLoaderData<SettingsData>();
  const isRecruiter = useAppSelector(selectRole) === 'recruiter';
  const [notifications, setNotifications] = useState(initial.notifications);
  const [sensitivity, setSensitivity] = useState(initial.matchSensitivity);

  const notificationItems: {
    key: keyof NotificationPreferences;
    label: string;
    description: string;
  }[] = [
    {
      key: 'matches',
      label: isRecruiter ? 'New candidate matches' : 'New job matches',
      description: isRecruiter
        ? 'When a strong candidate applies to one of your jobs.'
        : 'When a role scores above 80% against your resume.',
    },
    {
      key: 'statusUpdates',
      label: isRecruiter ? 'Campaign activity' : 'Application updates',
      description: isRecruiter
        ? 'When candidates complete an interview campaign.'
        : 'When a recruiter moves your application forward.',
    },
    {
      key: 'weeklyDigest',
      label: 'Weekly digest',
      description: 'A Monday summary of your activity.',
    },
    {
      key: 'productNews',
      label: 'Product news',
      description: 'Occasional updates about new features.',
    },
  ];

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast(siteConfig.demoNotice);
  };

  return (
    <>
      <PageHeader title="Settings" description="Manage notifications, matching and appearance." />
      <form onSubmit={handleSubmit} className="space-y-6">
        <AppearanceSettings />
        <Card>
          <CardHeader title="Notifications" />
          <CardContent className="divide-y divide-border py-2">
            {notificationItems.map(({ key, label, description }) => (
              <Switch
                key={key}
                id={`notify-${key}`}
                label={label}
                description={description}
                checked={notifications[key]}
                onCheckedChange={(checked) => {
                  setNotifications((current) => ({ ...current, [key]: checked }));
                }}
              />
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader
            title="AI matching"
            description="Controls how match scores are surfaced to you."
          />
          <CardContent>
            <FormField id="match-sensitivity" label="Match sensitivity" className="sm:max-w-md">
              <Select
                id="match-sensitivity"
                options={sensitivityOptions}
                value={sensitivity}
                onChange={(event) => {
                  const option = sensitivityOptions.find(
                    (item) => item.value === event.target.value,
                  );
                  if (option) setSensitivity(option.value);
                }}
              />
            </FormField>
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </>
  );
}
