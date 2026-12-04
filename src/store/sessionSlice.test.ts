import { describe, expect, it } from 'vitest';
import { demoUsers } from '@/data/users';
import { createAppStore } from './store';
import {
  selectRole,
  selectTheme,
  selectUser,
  signedIn,
  signedOut,
  themeToggled,
} from './sessionSlice';

describe('session slice', () => {
  it('starts signed out', () => {
    const state = createAppStore().getState();

    expect(selectRole(state)).toBeNull();
    expect(selectUser(state)).toBeNull();
  });

  it('signs in with the demo user for the chosen role and signs out again', () => {
    const store = createAppStore();

    store.dispatch(signedIn('recruiter'));
    expect(selectRole(store.getState())).toBe('recruiter');
    expect(selectUser(store.getState())).toEqual(demoUsers.recruiter);

    store.dispatch(signedOut());
    expect(selectRole(store.getState())).toBeNull();
    expect(selectUser(store.getState())).toBeNull();
  });

  it('keeps the theme when signing out and toggles it independently', () => {
    const store = createAppStore();

    store.dispatch(themeToggled());
    store.dispatch(signedIn('job_seeker'));
    store.dispatch(signedOut());

    expect(selectTheme(store.getState())).toBe('dark');
  });
});
