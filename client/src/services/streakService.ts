import dayjs from 'dayjs';

export interface DayActivity {
  date: string;
  solved: boolean;
  score: number;
  timeTaken?: number;
}

/**
 * Compute current streak (consecutive days played ending today)
 */
export function computeCurrentStreak(heatmap: Record<string, DayActivity>): number {
  let streak = 0;
  let d = dayjs();
  while (true) {
    const key = d.format('YYYY-MM-DD');
    const entry = heatmap[key];
    if (!entry?.solved) break;
    streak++;
    d = d.subtract(1, 'day');
  }
  return streak;
}

/**
 * Compute longest streak from heatmap
 */
export function computeLongestStreak(heatmap: Record<string, DayActivity>): number {
  const dates = Object.keys(heatmap)
    .filter((d) => heatmap[d]?.solved)
    .sort();
  if (dates.length === 0) return 0;
  let max = 1;
  let curr = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = dayjs(dates[i - 1]);
    const currDate = dayjs(dates[i]);
    if (currDate.diff(prev, 'day') === 1) {
      curr++;
    } else {
      max = Math.max(max, curr);
      curr = 1;
    }
  }
  return Math.max(max, curr);
}
