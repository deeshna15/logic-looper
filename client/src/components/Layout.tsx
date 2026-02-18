import { Outlet } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppSelector } from '@/store/hooks';

interface LayoutProps {
  children?: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { isGuest } = useAppSelector((s) => s.user);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-700/50 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <nav className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary-400 hover:text-primary-300 transition-colors">
            Logic Looper
          </Link>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link to="/play" className="text-slate-300 hover:text-white transition-colors text-sm sm:text-base">
              Play
            </Link>
            <Link to="/stats" className="text-slate-300 hover:text-white transition-colors text-sm sm:text-base">
              Stats
            </Link>
            <Link to="/leaderboard" className="text-slate-300 hover:text-white transition-colors text-sm sm:text-base">
              Leaderboard
            </Link>
            <Link to="/achievements" className="text-slate-300 hover:text-white transition-colors text-sm sm:text-base">
              Achievements
            </Link>
            <Link to="/settings" className="text-slate-300 hover:text-white transition-colors text-sm sm:text-base">
              Settings
            </Link>
            <Link
              to="/auth"
              className="text-slate-300 hover:text-white transition-colors text-sm sm:text-base"
            >
              {isGuest ? 'Sign in' : 'Profile'}
            </Link>
          </div>
        </nav>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children ?? <Outlet />}
        </motion.div>
      </main>
      <footer className="border-t border-slate-700/50 py-4 text-center text-slate-500 text-sm">
        Logic Looper · Daily puzzles, daily streaks
      </footer>
    </div>
  );
}
