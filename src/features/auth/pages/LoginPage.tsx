import { Building2, Info, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { paths } from '@/config/routes';
import { siteConfig } from '@/config/site';
import { useAppDispatch } from '@/store/hooks';
import { signedIn } from '@/store/sessionSlice';
import type { Role } from '@/types/session';
import { BrandPanel } from '../components/BrandPanel';
import { RoleOption } from '../components/RoleOption';

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const continueAs = (role: Role) => {
    dispatch(signedIn(role));
    void navigate(paths.dashboard);
  };

  return (
    <main className="flex min-h-dvh items-center justify-center p-4 sm:p-6 lg:p-8">
      <title>{`Sign in · ${siteConfig.name}`}</title>
      <div className="flex w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-xl">
        <BrandPanel />
        <div className="w-full p-6 sm:p-10 lg:w-1/2 xl:p-14">
          <div className="flex items-center justify-between">
            <BrandLogo />
            <ThemeToggle />
          </div>
          <h1 className="mt-10 text-2xl font-bold text-fg sm:text-3xl">Sign in</h1>
          <p className="mt-1 text-sm text-muted">Choose a role to explore the demo workspace.</p>

          <div className="mt-8 space-y-3">
            <RoleOption
              icon={UserRound}
              title="Continue as Job Seeker"
              description="See matched jobs, applications and your parsed resume."
              onSelect={() => {
                continueAs('job_seeker');
              }}
            />
            <RoleOption
              icon={Building2}
              title="Continue as Recruiter"
              description="Manage postings, AI candidate suggestions and campaigns."
              onSelect={() => {
                continueAs('recruiter');
              }}
            />
          </div>

          <p className="mt-8 flex items-start gap-2 rounded-lg bg-surface-2 p-3 text-xs text-muted">
            <Info aria-hidden className="mt-px size-4 shrink-0" />
            No account needed. This is a frontend-only showcase with static demo data; nothing you
            change is saved.
          </p>
        </div>
      </div>
    </main>
  );
}
