import { resume } from '@/data/resume';
import { respond } from '@/lib/demo-api';
import type { Resume } from '@/types/domain';

export function getResume(): Promise<Resume> {
  return respond(resume);
}
