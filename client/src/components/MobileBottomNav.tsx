import { NavLink } from 'react-router-dom';

const linkClass =
  'flex min-h-touch min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-2 text-[0.65rem] font-medium text-ink-400 transition-colors';

const activeClass = 'text-accent bg-accent/10';

export function MobileBottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-ink-700/80 bg-ink-900/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:hidden"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-between gap-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ''}`}
        >
          <span className="text-lg leading-none" aria-hidden>
            ◎
          </span>
          Home
        </NavLink>
        <NavLink
          to="/play"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ''}`}
        >
          <span className="text-lg leading-none" aria-hidden>
            ▶
          </span>
          Today
        </NavLink>
        <NavLink
          to="/stats"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ''}`}
        >
          <span className="text-lg leading-none" aria-hidden>
            ◧
          </span>
          Stats
        </NavLink>
        <NavLink
          to="/leaderboard"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ''}`}
        >
          <span className="text-lg leading-none" aria-hidden>
            ★
          </span>
          Board
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ''}`}
        >
          <span className="text-lg leading-none" aria-hidden>
            ≡
          </span>
          More
        </NavLink>
      </div>
    </nav>
  );
}
