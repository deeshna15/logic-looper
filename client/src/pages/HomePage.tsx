import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppSelector } from '@/store/hooks';

export function HomePage() {
  const { streakCount } = useAppSelector((s) => s.user);
  const { currentStreak } = useAppSelector((s) => s.streak);
  const streak = currentStreak || streakCount || 0;

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center text-center lg:max-w-2xl">
      <motion.p
        className="puzzle-kicker mb-3"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        One puzzle · One day
      </motion.p>
      <motion.h1
        className="font-display text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-tight tracking-tight text-paper"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        Train logic a few minutes a day
      </motion.h1>
      <motion.p
        className="mt-4 max-w-md text-base leading-relaxed text-ink-300 sm:text-lg"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
      >
        Grids, sequences, deductions, and gates — seeded by the calendar so everyone gets the same daily
        test.
      </motion.p>
      <motion.div
        className="mt-10 w-full max-w-sm"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.12 }}
      >
        <Link
          to="/play"
          className="puzzle-btn-primary w-full text-base shadow-lift"
        >
          Open today&apos;s puzzle
        </Link>
      </motion.div>
      <motion.div
        className="mt-8 flex items-center gap-3 rounded-3xl border border-ink-600 bg-ink-850/40 px-5 py-3 text-left shadow-inner"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <span className="text-2xl" aria-hidden>
          🔥
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">Streak</p>
          <p className="text-ink-100">
            <span className="font-display text-2xl font-semibold text-accent">{streak}</span>
            <span className="text-ink-400"> day{streak === 1 ? '' : 's'} in a row</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
