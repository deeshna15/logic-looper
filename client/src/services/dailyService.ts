import dayjs from 'dayjs';

/**
 * Daily engagement service - handles midnight reset, date logic
 */
export function getTodayDate(): string {
  return dayjs().format('YYYY-MM-DD');
}

export function isSameDay(a: string, b: string): boolean {
  return dayjs(a).isSame(dayjs(b), 'day');
}

export function getDaysUntilMidnight(): number {
  const now = dayjs();
  const tomorrow = now.add(1, 'day').startOf('day');
  return tomorrow.diff(now, 'second');
}

export function getLast365Days(): string[] {
  const dates: string[] = [];
  for (let i = 364; i >= 0; i--) {
    dates.push(dayjs().subtract(i, 'day').format('YYYY-MM-DD'));
  }
  return dates;
}

export function getDaysInYear(): string[] {
  const year = dayjs().year();
  const start = dayjs(`${year}-01-01`);
  const end = dayjs().isAfter(dayjs(`${year}-12-31`)) ? dayjs(`${year}-12-31`) : dayjs();
  const dates: string[] = [];
  let d = start;
  while (!d.isAfter(end)) {
    dates.push(d.format('YYYY-MM-DD'));
    d = d.add(1, 'day');
  }
  return dates;
}
