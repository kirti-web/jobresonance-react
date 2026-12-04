import { BriefcaseBusiness, MapPin, Star } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { cn } from '@/lib/cn';
import type { Candidate } from '@/types/domain';

interface CandidateCardProps {
  candidate: Candidate;
  jobTitle: string;
  shortlisted: boolean;
  onToggleShortlist: () => void;
  onViewProfile: () => void;
}

export function CandidateCard({
  candidate,
  jobTitle,
  shortlisted,
  onToggleShortlist,
  onViewProfile,
}: CandidateCardProps) {
  return (
    <Card className="flex flex-col p-5">
      <div className="flex items-start gap-3">
        <Avatar name={candidate.name} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-fg">{candidate.name}</h3>
          <p className="truncate text-sm text-muted">{candidate.headline}</p>
        </div>
        <ScoreRing score={candidate.matchScore} />
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        <span className="inline-flex items-center gap-1">
          <MapPin aria-hidden className="size-3.5" /> {candidate.location}
        </span>
        <span className="inline-flex items-center gap-1">
          <BriefcaseBusiness aria-hidden className="size-3.5" /> {candidate.experienceYears} yrs
        </span>
      </div>
      <p className="mt-3 text-xs text-muted">
        Suggested for <span className="font-medium text-fg">{jobTitle}</span>
      </p>

      <div className="mt-3 flex flex-1 flex-wrap content-start gap-1.5">
        {candidate.matchedSkills.map((skill) => (
          <Badge key={skill} tone="success">
            {skill}
          </Badge>
        ))}
        {candidate.missingSkills.map((skill) => (
          <Badge key={skill} className="line-through decoration-muted/60">
            {skill}
          </Badge>
        ))}
      </div>

      <div className="mt-5 flex gap-2 border-t border-border pt-4">
        <Button variant="secondary" size="sm" className="flex-1" onClick={onViewProfile}>
          View profile
        </Button>
        <Button
          variant={shortlisted ? 'primary' : 'secondary'}
          size="sm"
          className="flex-1"
          aria-pressed={shortlisted}
          onClick={onToggleShortlist}
        >
          <Star aria-hidden className={cn('size-4', shortlisted && 'fill-current')} />
          {shortlisted ? 'Shortlisted' : 'Shortlist'}
        </Button>
      </div>
    </Card>
  );
}
