import { ArrowLeft, Bookmark, Check, Send } from 'lucide-react';
import { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { toast } from 'sonner';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { paths } from '@/config/routes';
import { siteConfig } from '@/config/site';
import { BulletSection } from '../components/BulletSection';
import { JobFacts } from '../components/JobFacts';
import { MatchBreakdownCard } from '../components/MatchBreakdownCard';
import type { JobDetailsData } from '../types';

export function JobDetailsPage() {
  const { job, match, application } = useLoaderData<JobDetailsData>();
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  const applied = application !== null || appliedJobIds.includes(job.id);

  const apply = () => {
    setAppliedJobIds((ids) => [...ids, job.id]);
    toast.success(`Application sent to ${job.company}`, { description: siteConfig.demoNotice });
  };

  return (
    <>
      <Link
        to={paths.dashboard}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg"
      >
        <ArrowLeft aria-hidden className="size-4" /> Back to dashboard
      </Link>
      <PageHeader
        title={job.title}
        description={`${job.company} · ${job.location}`}
        actions={
          <>
            <Button variant="secondary" onClick={() => toast(siteConfig.demoNotice)}>
              <Bookmark aria-hidden className="size-4" /> Save
            </Button>
            <Button onClick={apply} disabled={applied}>
              {applied ? (
                <Check aria-hidden className="size-4" />
              ) : (
                <Send aria-hidden className="size-4" />
              )}
              {applied ? 'Applied' : 'Apply now'}
            </Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card>
            <JobFacts job={job} />
          </Card>
          <Card>
            <CardHeader title="About the role" />
            <CardContent className="text-sm leading-relaxed text-fg">{job.description}</CardContent>
          </Card>
          <BulletSection title="Responsibilities" items={job.responsibilities} />
          <Card>
            <CardHeader
              title="Required skills"
              description="Highlighted skills appear on your resume"
            />
            <CardContent className="flex flex-wrap gap-2">
              {job.requiredSkills.map((skill) => (
                <Badge
                  key={skill}
                  tone={match.matchedSkills.includes(skill) ? 'success' : 'neutral'}
                >
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>
          <BulletSection title="Benefits" items={job.benefits} />
        </div>
        <aside className="order-first xl:sticky xl:top-24 xl:order-none xl:self-start">
          <MatchBreakdownCard match={match} />
        </aside>
      </div>
    </>
  );
}
