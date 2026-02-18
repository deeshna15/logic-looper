import { useAppSelector } from '@/store/hooks';
import { motion } from 'framer-motion';

export function AchievementsPage() {
  const { list } = useAppSelector((s) => s.achievements);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Achievements</h1>
      <p className="text-slate-400 text-sm mb-6">Unlock badges by playing daily.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-xl border p-4 flex items-center gap-4 ${
              a.unlockedAt
                ? 'border-primary-500/50 bg-primary-500/10'
                : 'border-slate-700/50 bg-slate-800/30 opacity-60'
            }`}
          >
            <span className="text-3xl">{a.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white">{a.name}</p>
              <p className="text-slate-400 text-sm truncate">{a.description}</p>
              {a.unlockedAt && (
                <p className="text-xs text-primary-400 mt-1">
                  Unlocked {new Date(a.unlockedAt).toLocaleDateString()}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
