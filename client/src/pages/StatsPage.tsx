import { useAppSelector } from '@/store/hooks';
import { Heatmap } from '@/components/Heatmap';

export function StatsPage() {
  const { streakCount, totalPoints } = useAppSelector((s) => s.user);
  const { currentStreak, longestStreak } = useAppSelector((s) => s.streak);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Your Stats</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6">
          <p className="text-slate-400 text-sm">Current Streak</p>
          <p className="text-3xl font-bold text-primary-400">
            {currentStreak || streakCount || 0} days
          </p>
        </div>
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6">
          <p className="text-slate-400 text-sm">Longest Streak</p>
          <p className="text-3xl font-bold text-white">{longestStreak} days</p>
        </div>
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:col-span-2">
          <p className="text-slate-400 text-sm">Total Points</p>
          <p className="text-3xl font-bold text-white">{totalPoints}</p>
        </div>
      </div>
      <div className="mt-8 rounded-xl border border-slate-700/50 bg-slate-800/30 p-6">
        <p className="text-slate-400 text-sm mb-4">Activity Heatmap (Last 365 days)</p>
        <Heatmap />
      </div>
    </div>
  );
}
