import { BriefcaseBusiness, MapPin, Star } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tones';
import type { Candidate } from '@/types/domain';

interface CandidateProfileModalProps {
  candidate: Candidate | null;
  jobTitle: string;
  shortlisted: boolean;
  onToggleShortlist: () => void;
  onClose: () => void;
}

export function CandidateProfileModal({
  candidate,
  jobTitle,
  shortlisted,
  onToggleShortlist,
  onClose,
}: CandidateProfileModalProps) {
  return (
    <Modal
      open={candidate !== null}
      onClose={onClose}
      title="Candidate profile"
      description={`Suggested for ${jobTitle}`}
    >
      {candidate && (
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <Avatar name={candidate.name} />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-fg">{candidate.name}</p>
              <p className="text-sm text-muted">{candidate.headline}</p>
              <div className="mt-1 flex flex-wrap gap-x-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin aria-hidden className="size-3.5" /> {candidate.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <BriefcaseBusiness aria-hidden className="size-3.5" />
                  {candidate.experienceYears} yrs experience
                </span>
              </div>
            </div>
            <ScoreRing score={candidate.matchScore} />
          </div>

          <SkillList title="Matching skills" skills={candidate.matchedSkills} tone="success" />
          <SkillList title="Skill gaps" skills={candidate.missingSkills} tone="neutral" />

          <div className="flex justify-end gap-2 border-t border-border pt-4">
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
            <Button
              variant={shortlisted ? 'primary' : 'secondary'}
              aria-pressed={shortlisted}
              onClick={onToggleShortlist}
            >
              <Star aria-hidden className={cn('size-4', shortlisted && 'fill-current')} />
              {shortlisted ? 'Shortlisted' : 'Shortlist'}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

function SkillList({ title, skills, tone }: { title: string; skills: string[]; tone: Tone }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-fg">{title}</p>
      {skills.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <Badge key={skill} tone={tone}>
              {skill}
            </Badge>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">None, covers every required skill.</p>
      )}
    </div>
  );
}
