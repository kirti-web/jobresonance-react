export type MatchSensitivity = 'exploratory' | 'balanced' | 'strict';

export interface NotificationPreferences {
  matches: boolean;
  statusUpdates: boolean;
  weeklyDigest: boolean;
  productNews: boolean;
}

export interface SettingsData {
  notifications: NotificationPreferences;
  matchSensitivity: MatchSensitivity;
}
