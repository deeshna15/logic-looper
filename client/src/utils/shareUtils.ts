/**
 * Friend Challenges - Share puzzle state via URL
 */
export function createChallengeUrl(puzzleDate: string, puzzleType: string, score: number, timeTaken: number): string {
  const state = btoa(JSON.stringify({ d: puzzleDate, t: puzzleType, s: score, tm: timeTaken }));
  return `${window.location.origin}/challenge/${state}`;
}

export function parseChallengeUrl(stateEncoded: string): { date: string; type: string; score: number; timeTaken: number } | null {
  try {
    const decoded = atob(stateEncoded);
    const { d, t, s, tm } = JSON.parse(decoded);
    return { date: d, type: t, score: s ?? 0, timeTaken: tm ?? 0 };
  } catch {
    return null;
  }
}
