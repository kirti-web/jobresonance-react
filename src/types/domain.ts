export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';
export type JobType = 'Full-time' | 'Part-time' | 'Contract';

export interface SalaryRange {
  min: number;
  max: number;
  currency: 'USD';
}

interface JobBase {
  id: string;
  title: string;
  company: string;
  location: string;
  workMode: WorkMode;
  jobType: JobType;
  salary: SalaryRange;
  requiredSkills: string[];
  postedAt: string;
  closingAt: string;
}

export interface Job extends JobBase {
  experienceYears: { min: number; max: number };
  description: string;
  responsibilities: string[];
  benefits: string[];
}

export type JobPostingStatus = 'published' | 'draft' | 'closed';

export interface JobPosting extends JobBase {
  status: JobPostingStatus;
  applicants: number;
}

export interface MatchBreakdown {
  skills: number;
  experience: number;
  education: number;
  location: number;
}

export interface JobMatch {
  jobId: string;
  score: number;
  breakdown: MatchBreakdown;
  matchedSkills: string[];
  missingSkills: string[];
  summary: string;
}

export type ApplicationStatus = 'applied' | 'in_review' | 'interview' | 'offer' | 'rejected';

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  appliedAt: string;
  status: ApplicationStatus;
  matchScore: number;
}

export interface Candidate {
  id: string;
  jobId: string;
  name: string;
  headline: string;
  location: string;
  experienceYears: number;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
}

export type CampaignStatus = 'active' | 'paused' | 'completed' | 'draft';

export interface Campaign {
  id: string;
  name: string;
  jobTitle: string;
  status: CampaignStatus;
  invited: number;
  completed: number;
  averageScore: number | null;
  questionCount: number;
  startsAt: string;
  endsAt: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string | null;
  highlights: string[];
}

interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  startYear: number;
  endYear: number;
}

export interface Resume {
  fileName: string;
  uploadedAt: string;
  summary: string;
  skills: { category: string; items: string[] }[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
}

interface Certification {
  name: string;
  issuer: string;
  year: number;
}

export interface SeekerProfile {
  headline: string;
  location: string;
  phone: string;
  about: string;
  availableFrom: string;
  openToWork: boolean;
  desiredRoles: string[];
  workModes: WorkMode[];
  salaryExpectation: SalaryRange;
  certifications: Certification[];
}

export interface PipelineStage {
  stage: string;
  count: number;
}
