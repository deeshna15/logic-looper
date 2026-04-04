import { Outlet } from 'react-router-dom';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppSelector } from '@/store/hooks';
import { MobileBottomNav } from '@/components/MobileBottomNav';

interface LayoutProps {
  children?: React.ReactNode;
}

const desktopLink =
  'rounded-lg px-3 py-2 text-sm font-medium text-ink-300 transition-colors hover:bg-ink-800 hover:text-ink-100';

const desktopActive = 'bg-ink-800 text-accent';

export function Layout({ children }: LayoutProps) {
  const { isGuest } = useAppSelector((s) => s.user);

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col">
      <header className="sticky top-0 z-40 border-b border-ink-700/60 bg-ink-900/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-5">
          <Link
            to="/"
            className="font-display text-lg font-semibold tracking-tight text-paper sm:text-xl"
          >
            Logic Looper
          </Link>
          <div className="hidden items-center gap-0.5 md:flex">
            <NavLink to="/play" className={({ isActive }) => `${desktopLink} ${isActive ? desktopActive : ''}`}>
              Play
            </NavLink>
            <NavLink to="/stats" className={({ isActive }) => `${desktopLink} ${isActive ? desktopActive : ''}`}>
              Stats
            </NavLink>
            <NavLink
              to="/leaderboard"
              className={({ isActive }) => `${desktopLink} ${isActive ? desktopActive : ''}`}
            >
              Leaderboard
            </NavLink>
            <NavLink
              to="/achievements"
              className={({ isActive }) => `${desktopLink} ${isActive ? desktopActive : ''}`}
            >
              Achievements
            </NavLink>
            <NavLink
              to="/settings"
              className={({ isActive }) => `${desktopLink} ${isActive ? desktopActive : ''}`}
            >
              Settings
            </NavLink>
            <NavLink
              to="/auth"
              className={({ isActive }) =>
                `${desktopLink} ml-1 border border-ink-600 ${isActive ? `${desktopActive} border-accent/40` : ''}`
              }
            >
              {isGuest ? 'Sign in' : 'Profile'}
            </NavLink>
          </div>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-5 sm:py-8 md:pb-10 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
        >
          {children ?? <Outlet />}
        </motion.div>
      </main>
      <footer className="hidden border-t border-ink-800 py-4 text-center text-xs text-ink-500 md:block">
        Logic Looper — one fresh logic challenge each day
      </footer>
      <MobileBottomNav />
    </div>
  );
}
