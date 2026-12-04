import { respond } from '@/lib/demo-api';
import type { SettingsData } from '../types';

const defaults: SettingsData = {
  notifications: { matches: true, statusUpdates: true, weeklyDigest: false, productNews: false },
  matchSensitivity: 'balanced',
};

export function getSettings(): Promise<SettingsData> {
  return respond(defaults);
}
