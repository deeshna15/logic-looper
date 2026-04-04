import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setTimedMode, setDifficulty } from '@/store/slices/settingsSlice';
import { loadSettings, saveSettings } from '@/services/persistenceService';

export function SettingsPage() {
  const dispatch = useAppDispatch();
  const { timedMode, difficultyLevel, hintsRemaining } = useAppSelector((s) => s.settings);

  const handleTimedToggle = async (enabled: boolean) => {
    dispatch(setTimedMode(enabled));
    const settings = await loadSettings();
    await saveSettings({ ...settings, timedModeEnabled: enabled });
  };

  const handleDifficulty = async (level: number) => {
    dispatch(setDifficulty(level));
    const settings = await loadSettings();
    await saveSettings({ ...settings, difficultyLevel: level });
  };

  const card = 'rounded-3xl border border-ink-600/70 bg-ink-850/35 p-5 shadow-card sm:p-6';

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display mb-6 text-2xl font-semibold text-paper sm:text-3xl">Settings</h1>
      <div className="space-y-5">
        <div className={`${card} md:hidden`}>
          <h2 className="mb-3 font-semibold text-ink-100">Quick links</h2>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/achievements" className="text-accent hover:underline">
              Achievements
            </Link>
            <Link to="/auth" className="text-accent hover:underline">
              Account
            </Link>
          </div>
        </div>
        <div className={card}>
          <h2 className="mb-2 font-semibold text-ink-100">Timed mode</h2>
          <p className="mb-4 text-sm leading-relaxed text-ink-400">
            Optional timer for extra challenge. Your solve time will be recorded.
          </p>
          <button
            type="button"
            onClick={() => handleTimedToggle(!timedMode)}
            className={`min-h-touch rounded-2xl px-5 py-2.5 font-medium transition-colors ${
              timedMode ? 'bg-accent text-ink-950' : 'bg-ink-700 text-ink-200 hover:bg-ink-600'
            }`}
          >
            {timedMode ? 'On' : 'Off'}
          </button>
        </div>
        <div className={card}>
          <h2 className="mb-2 font-semibold text-ink-100">Difficulty</h2>
          <p className="mb-4 text-sm leading-relaxed text-ink-400">
            Affects puzzle complexity (1–5). Auto-adjusts based on performance.
          </p>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => handleDifficulty(l)}
                className={`flex h-11 w-11 items-center justify-center rounded-xl font-semibold transition-colors ${
                  difficultyLevel === l
                    ? 'bg-accent text-ink-950'
                    : 'bg-ink-700 text-ink-200 hover:bg-ink-600'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className={card}>
          <h2 className="mb-2 font-semibold text-ink-100">Hints</h2>
          <p className="text-sm text-ink-400">
            {hintsRemaining} remaining today. Resets at midnight.
          </p>
        </div>
      </div>
    </div>
  );
}
