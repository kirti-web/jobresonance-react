import { Download, FileText, GraduationCap } from 'lucide-react';
import { useLoaderData } from 'react-router';
import { toast } from 'sonner';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { siteConfig } from '@/config/site';
import { formatDate } from '@/lib/format';
import type { Resume } from '@/types/domain';
import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { SkillGroups } from '../components/SkillGroups';
import { UploadDropzone } from '../components/UploadDropzone';

export function ResumePage() {
  const resume = useLoaderData<Resume>();

  return (
    <>
      <PageHeader
        title="Resume"
        description="Your resume, parsed by AI and used to score every job match."
        actions={
          <Button variant="secondary" onClick={() => toast(siteConfig.demoNotice)}>
            <Download aria-hidden className="size-4" /> Download
          </Button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card>
            <CardHeader title="Professional summary" />
            <CardContent className="text-sm leading-relaxed text-fg">{resume.summary}</CardContent>
          </Card>
          <ExperienceTimeline entries={resume.experience} />
          <Card>
            <CardHeader title="Education" />
            <CardContent className="space-y-4">
              {resume.education.map((entry) => (
                <div key={entry.id} className="flex gap-3">
                  <GraduationCap aria-hidden className="mt-0.5 size-5 text-primary" />
                  <div>
                    <p className="font-medium text-fg">{entry.degree}</p>
                    <p className="text-sm text-muted">
                      {entry.institution} · {entry.startYear}-{entry.endYear}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Current file" />
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 rounded-lg bg-surface-2 p-3">
                <FileText aria-hidden className="size-8 text-danger" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-fg">{resume.fileName}</p>
                  <p className="text-xs text-muted">Uploaded {formatDate(resume.uploadedAt)}</p>
                </div>
                <Badge tone="success">Parsed</Badge>
              </div>
              <UploadDropzone />
            </CardContent>
          </Card>
          <SkillGroups groups={resume.skills} />
        </div>
      </div>
    </>
  );
}
