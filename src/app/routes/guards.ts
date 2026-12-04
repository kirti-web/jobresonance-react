import { createContext, redirect, type MiddlewareFunction } from 'react-router';
import { paths } from '@/config/routes';
import type { SessionState } from '@/store/sessionSlice';
import type { Role, User } from '@/types/session';

export type SessionReader = () => SessionState;

export const sessionContext = createContext<{ role: Role; user: User }>();

export function requireSession(readSession: SessionReader): MiddlewareFunction {
  return ({ context }) => {
    const { role, user } = readSession();
    if (!role || !user) throw redirect(paths.login);
    context.set(sessionContext, { role, user });
  };
}

// must run after requireSession
export function requireRole(role: Role): MiddlewareFunction {
  return ({ context }) => {
    if (context.get(sessionContext).role !== role) throw redirect(paths.dashboard);
  };
}

export function redirectIfAuthenticated(readSession: SessionReader): MiddlewareFunction {
  return () => {
    if (readSession().role) throw redirect(paths.dashboard);
  };
}
