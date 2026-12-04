import { siteConfig } from '@/config/site';
import { demoUsers } from '@/data/users';
import type { Role, Theme } from '@/types/session';
import { initialSessionState, type SessionState } from './sessionSlice';

interface PersistedSession {
  role: Role | null;
  theme: Theme;
}

const roles: readonly Role[] = ['job_seeker', 'recruiter'];
const themes: readonly Theme[] = ['light', 'dark'];

function isPersistedSession(value: unknown): value is PersistedSession {
  if (typeof value !== 'object' || value === null) return false;
  const { role, theme } = value as Record<string, unknown>;
  return (role === null || roles.includes(role as Role)) && themes.includes(theme as Theme);
}

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function loadSession(): SessionState {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(siteConfig.storageKey) ?? 'null');
    if (isPersistedSession(parsed)) {
      return {
        role: parsed.role,
        user: parsed.role ? demoUsers[parsed.role] : null,
        theme: parsed.theme,
      };
    }
  } catch {
    // bad JSON or blocked storage, use defaults
  }
  return { ...initialSessionState, theme: systemTheme() };
}

export function saveSession({ role, theme }: SessionState): void {
  try {
    const persisted: PersistedSession = { role, theme };
    localStorage.setItem(siteConfig.storageKey, JSON.stringify(persisted));
  } catch {
    // storage full or blocked (private mode), ignore
  }
}
