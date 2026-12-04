import {
  BriefcaseBusiness,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Megaphone,
  Settings,
  UserRound,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { paths } from '@/config/routes';
import type { Role } from '@/types/session';

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

export const navigation: Record<Role, NavItem[]> = {
  job_seeker: [
    { label: 'Dashboard', to: paths.dashboard, icon: LayoutDashboard },
    { label: 'Applications', to: paths.applications, icon: ClipboardList },
    { label: 'Resume', to: paths.resume, icon: FileText },
    { label: 'Profile', to: paths.profile, icon: UserRound },
    { label: 'Settings', to: paths.settings, icon: Settings },
  ],
  recruiter: [
    { label: 'Dashboard', to: paths.dashboard, icon: LayoutDashboard },
    { label: 'Jobs', to: paths.jobs, icon: BriefcaseBusiness },
    { label: 'Candidates', to: paths.candidates, icon: UsersRound },
    { label: 'Campaigns', to: paths.campaigns, icon: Megaphone },
    { label: 'Settings', to: paths.settings, icon: Settings },
  ],
};

export const roleLabels: Record<Role, string> = {
  job_seeker: 'Job Seeker',
  recruiter: 'Recruiter',
};
