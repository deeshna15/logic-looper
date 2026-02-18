import { openDB } from 'idb';

const DB_NAME = 'logic-looper-db';
const DB_VERSION = 1;
const STORES = {
  progress: 'progress',
  settings: 'settings',
} as const;

export const puzzleDb = openDB(DB_NAME, DB_VERSION, {
  upgrade(db) {
    if (!db.objectStoreNames.contains(STORES.progress)) {
      db.createObjectStore(STORES.progress, { keyPath: 'date' });
    }
    if (!db.objectStoreNames.contains(STORES.settings)) {
      db.createObjectStore(STORES.settings, { keyPath: 'key' });
    }
  },
});

export interface ProgressEntry {
  date: string;
  solved: boolean;
  score: number;
  timeTaken?: number;
  userAnswer?: unknown;
}

export async function saveProgress(entry: ProgressEntry) {
  const db = await puzzleDb;
  await db.put(STORES.progress, entry);
}

export async function getProgress(date: string): Promise<ProgressEntry | undefined> {
  const db = await puzzleDb;
  return db.get(STORES.progress, date);
}

export async function getAllProgress(): Promise<ProgressEntry[]> {
  const db = await puzzleDb;
  return db.getAll(STORES.progress);
}

export async function getSetting<T>(key: string): Promise<T | undefined> {
  const db = await puzzleDb;
  const row = await db.get(STORES.settings, key) as { key: string; value: T } | undefined;
  return row?.value;
}

export async function setSetting<T>(key: string, value: T) {
  const db = await puzzleDb;
  await db.put(STORES.settings, { key, value });
}

const ACHIEVEMENTS_KEY = 'achievements';

export async function getAchievements() {
  return getSetting<{ id: string; unlockedAt: string | null }[]>(ACHIEVEMENTS_KEY);
}

export async function saveAchievements(achievements: { id: string; unlockedAt: string | null }[]) {
  await setSetting(ACHIEVEMENTS_KEY, achievements);
}
