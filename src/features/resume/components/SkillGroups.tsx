import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import type { Resume } from '@/types/domain';

export function SkillGroups({ groups }: { groups: Resume['skills'] }) {
  return (
    <Card>
      <CardHeader title="Skills" description="Extracted from your resume" />
      <CardContent className="space-y-4">
        {groups.map((group) => (
          <div key={group.category}>
            <h3 className="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <Badge key={skill} tone="primary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
