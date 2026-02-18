import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppSelector } from '@/store/hooks';

export function HomePage() {
  const { streakCount } = useAppSelector((s) => s.user);
  const { currentStreak } = useAppSelector((s) => s.streak);

  return (
    <div className="max-w-2xl mx-auto text-center">
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-white mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Logic Looper
      </motion.h1>
      <motion.p
        className="text-slate-400 text-lg mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Daily logic puzzles. Build your streak. Challenge your mind.
      </motion.p>
      <motion.div
        className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Link
          to="/play"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-semibold transition-colors shadow-lg shadow-primary-500/25"
        >
          Play Today&apos;s Puzzle
        </Link>
      </motion.div>
      <motion.div
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <span className="text-2xl">🔥</span>
        <span className="text-slate-300">
          Current streak: <strong className="text-white">{currentStreak || streakCount || 0}</strong> days
        </span>
      </motion.div>
    </div>
  );
}
