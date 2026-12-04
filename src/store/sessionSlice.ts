import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { demoUsers } from '@/data/users';
import type { Role, Theme, User } from '@/types/session';

export interface SessionState {
  role: Role | null;
  user: User | null;
  theme: Theme;
}

export const initialSessionState: SessionState = {
  role: null,
  user: null,
  theme: 'light',
};

const sessionSlice = createSlice({
  name: 'session',
  initialState: initialSessionState,
  reducers: {
    signedIn(state, action: PayloadAction<Role>) {
      state.role = action.payload;
      state.user = demoUsers[action.payload];
    },
    signedOut(state) {
      state.role = null;
      state.user = null;
    },
    themeChanged(state, action: PayloadAction<Theme>) {
      state.theme = action.payload;
    },
    themeToggled(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
  },
  selectors: {
    selectRole: (state) => state.role,
    selectUser: (state) => state.user,
    selectTheme: (state) => state.theme,
  },
});

export const { signedIn, signedOut, themeChanged, themeToggled } = sessionSlice.actions;
export const { selectRole, selectUser, selectTheme } = sessionSlice.selectors;
export const sessionReducer = sessionSlice.reducer;
