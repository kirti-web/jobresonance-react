import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider, type RouteObject } from 'react-router';
import { describe, expect, it } from 'vitest';
import { demoUsers } from '@/data/users';
import { initialSessionState, type SessionState } from '@/store/sessionSlice';
import type { Role } from '@/types/session';
import { redirectIfAuthenticated, requireRole, requireSession } from './guards';

const sessionAs = (role: Role | null): SessionState =>
  role ? { ...initialSessionState, role, user: demoUsers[role] } : initialSessionState;

function renderAt(path: string, session: SessionState) {
  const readSession = () => session;
  const page =
    (name: string): RouteObject['loader'] =>
    () =>
      name;
  const routes: RouteObject[] = [
    {
      path: '/login',
      middleware: [redirectIfAuthenticated(readSession)],
      loader: page('login'),
      Component: () => <h1>Login</h1>,
    },
    {
      middleware: [requireSession(readSession)],
      children: [
        { path: '/dashboard', loader: page('dashboard'), Component: () => <h1>Dashboard</h1> },
        {
          middleware: [requireRole('recruiter')],
          children: [{ path: '/jobs', loader: page('jobs'), Component: () => <h1>Jobs</h1> }],
        },
      ],
    },
  ];
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

describe('route guards', () => {
  it('redirects anonymous visitors to the login screen', async () => {
    renderAt('/jobs', sessionAs(null));
    expect(await screen.findByRole('heading', { name: 'Login' })).toBeInTheDocument();
  });

  it('redirects users without the required role to their dashboard', async () => {
    renderAt('/jobs', sessionAs('job_seeker'));
    expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
  });

  it('allows users with the required role through', async () => {
    renderAt('/jobs', sessionAs('recruiter'));
    expect(await screen.findByRole('heading', { name: 'Jobs' })).toBeInTheDocument();
  });

  it('keeps signed-in users away from the login screen', async () => {
    renderAt('/login', sessionAs('recruiter'));
    expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
  });
});
