import { loadSession, saveSession } from './persistence';
import { createAppStore } from './store';

export const appStore = createAppStore(loadSession());

appStore.subscribe(() => {
  saveSession(appStore.getState().session);
});
