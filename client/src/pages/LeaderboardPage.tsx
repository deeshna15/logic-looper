import { useEffect, useState } from 'react';

interface LeaderboardEntry {
  rank: number;
  email: string;
  score: number;
  timeTaken: number;
}

export function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        const res = await fetch('/api/leaderboard');
        const data = await res.json();
        setEntries(data.entries ?? []);
      } catch {
        setEntries([]);
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Daily Leaderboard</h1>
      <p className="text-slate-400 text-sm mb-6">Top 100 scores for today (synced with server)</p>
      {loading ? (
        <div className="text-slate-500">Loading...</div>
      ) : entries.length === 0 ? (
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-8 text-center text-slate-500">
          <p>No scores yet. Be the first!</p>
          <p className="text-sm mt-2">Complete today&apos;s puzzle and sign in to appear on the leaderboard.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 font-medium">#</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Player</th>
                <th className="text-right py-3 px-4 text-slate-400 font-medium">Score</th>
                <th className="text-right py-3 px-4 text-slate-400 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.rank} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-mono text-primary-400">{e.rank}</td>
                  <td className="py-3 px-4 text-white">{e.email}</td>
                  <td className="py-3 px-4 text-right font-mono">{e.score}</td>
                  <td className="py-3 px-4 text-right text-slate-400">{e.timeTaken}s</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
