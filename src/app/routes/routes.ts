import { redirect, type RouteObject } from 'react-router';
import { AppLayout } from '@/components/layout/AppLayout';
import { paths } from '@/config/routes';
import {
  redirectIfAuthenticated,
  requireRole,
  requireSession,
  sessionContext,
  type SessionReader,
} from './guards';
import { NotFoundPage } from './NotFoundPage';
import { PageLoader } from './PageLoader';
import { RouteErrorBoundary } from './RouteErrorBoundary';

const seekerRoutes: RouteObject[] = [
  {
    path: `${paths.jobs}/:jobId`,
    lazy: async () => {
      const { JobDetailsPage, getJobDetails } = await import('@/features/jobs');
      return {
        Component: JobDetailsPage,
        loader: ({ params }) => getJobDetails(params.jobId ?? ''),
      };
    },
  },
  {
    path: paths.applications,
    lazy: async () => {
      const { ApplicationsPage, getApplications } = await import('@/features/applications');
      return { Component: ApplicationsPage, loader: getApplications };
    },
  },
  {
    path: paths.resume,
    lazy: async () => {
      const { ResumePage, getResume } = await import('@/features/resume');
      return { Component: ResumePage, loader: getResume };
    },
  },
  {
    path: paths.profile,
    lazy: async () => {
      const { ProfilePage, getProfile } = await import('@/features/profile');
      return { Component: ProfilePage, loader: getProfile };
    },
  },
];

const recruiterRoutes: RouteObject[] = [
  {
    path: paths.jobs,
    lazy: async () => {
      const { JobsPage, getJobPostings } = await import('@/features/jobs');
      return { Component: JobsPage, loader: getJobPostings };
    },
  },
  {
    path: paths.candidates,
    lazy: async () => {
      const { CandidatesPage, getCandidateSuggestions } = await import('@/features/candidates');
      return { Component: CandidatesPage, loader: getCandidateSuggestions };
    },
  },
  {
    path: paths.campaigns,
    lazy: async () => {
      const { CampaignsPage, getCampaigns } = await import('@/features/campaigns');
      return { Component: CampaignsPage, loader: getCampaigns };
    },
  },
];

export function createRoutes(readSession: SessionReader): RouteObject[] {
  return [
    {
      path: paths.root,
      ErrorBoundary: RouteErrorBoundary,
      HydrateFallback: PageLoader,
      children: [
        {
          path: paths.login,
          middleware: [redirectIfAuthenticated(readSession)],
          lazy: async () => {
            const { LoginPage } = await import('@/features/auth');
            return { Component: LoginPage };
          },
        },
        {
          middleware: [requireSession(readSession)],
          Component: AppLayout,
          children: [
            {
              ErrorBoundary: RouteErrorBoundary,
              children: [
                { index: true, loader: () => redirect(paths.dashboard) },
                {
                  path: paths.dashboard,
                  lazy: async () => {
                    const { DashboardPage, getDashboard } = await import('@/features/dashboard');
                    return {
                      Component: DashboardPage,
                      loader: ({ context }) => getDashboard(context.get(sessionContext).role),
                    };
                  },
                },
                {
                  path: paths.settings,
                  lazy: async () => {
                    const { SettingsPage, getSettings } = await import('@/features/settings');
                    return { Component: SettingsPage, loader: getSettings };
                  },
                },
                { middleware: [requireRole('job_seeker')], children: seekerRoutes },
                { middleware: [requireRole('recruiter')], children: recruiterRoutes },
              ],
            },
          ],
        },
        { path: '*', Component: NotFoundPage },
      ],
    },
  ];
}
