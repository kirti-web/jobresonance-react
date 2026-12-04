import { BriefcaseBusiness, CalendarClock, DollarSign, Laptop, MapPin } from 'lucide-react';
import { formatDate, formatExperience, formatSalaryRange } from '@/lib/format';
import type { Job } from '@/types/domain';

export function JobFacts({ job }: { job: Job }) {
  const facts = [
    { icon: MapPin, label: 'Location', value: job.location },
    { icon: Laptop, label: 'Work mode', value: `${job.workMode} · ${job.jobType}` },
    { icon: DollarSign, label: 'Salary', value: formatSalaryRange(job.salary) },
    { icon: BriefcaseBusiness, label: 'Experience', value: formatExperience(job.experienceYears) },
    { icon: CalendarClock, label: 'Apply by', value: formatDate(job.closingAt) },
  ];

  return (
    <dl className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
      {facts.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-start gap-3">
          <span className="rounded-lg bg-primary-soft p-2 text-primary">
            <Icon aria-hidden className="size-4" />
          </span>
          <div>
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="text-sm font-medium text-fg">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
