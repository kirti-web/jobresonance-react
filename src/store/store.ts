import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { sessionReducer, type SessionState } from './sessionSlice';

const rootReducer = combineReducers({ session: sessionReducer });

export type RootState = ReturnType<typeof rootReducer>;

export function createAppStore(session?: SessionState) {
  return configureStore({
    reducer: rootReducer,
    preloadedState: session ? { session } : undefined,
  });
}

type AppStore = ReturnType<typeof createAppStore>;
export type AppDispatch = AppStore['dispatch'];
