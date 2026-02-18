import { saveProgress, getProgress, getSetting, setSetting } from '@/engine/storage';
import type { ProgressEntry } from '@/engine/storage';

const USER_KEY = 'logic-looper-user';
const HEATMAP_KEY = 'logic-looper-heatmap';
const SETTINGS_KEY = 'settings';

export interface PersistedUser {
  id: string | null;
  email: string | null;
  isGuest: boolean;
  streakCount: number;
  lastPlayed: string | null;
  totalPoints: number;
}

export interface PersistedSettings {
  hintsRemaining: number;
  hintsResetDate: string;
  difficultyLevel: number;
  timedModeEnabled: boolean;
}

export async function loadUser(): Promise<PersistedUser | null> {
  try {
    const s = localStorage.getItem(USER_KEY);
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}

export function saveUser(user: PersistedUser) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export async function loadHeatmap(): Promise<Record<string, ProgressEntry>> {
  try {
    const s = localStorage.getItem(HEATMAP_KEY);
    return s ? JSON.parse(s) : {};
  } catch {
    return {};
  }
}

export function saveHeatmap(heatmap: Record<string, ProgressEntry>) {
  localStorage.setItem(HEATMAP_KEY, JSON.stringify(heatmap));
}

export async function loadProgress(date: string): Promise<ProgressEntry | undefined> {
  return getProgress(date);
}

export async function persistProgress(entry: ProgressEntry) {
  await saveProgress(entry);
  const heatmap = await loadHeatmap();
  heatmap[entry.date] = entry;
  saveHeatmap(heatmap);
}

export async function loadSettings(): Promise<PersistedSettings> {
  const row = await getSetting<PersistedSettings>(SETTINGS_KEY);
  if (row) return row;
  return {
    hintsRemaining: 3,
    hintsResetDate: new Date().toISOString().slice(0, 10),
    difficultyLevel: 1,
    timedModeEnabled: false,
  };
}

export async function saveSettings(settings: PersistedSettings) {
  await setSetting<PersistedSettings>(SETTINGS_KEY, settings);
}
