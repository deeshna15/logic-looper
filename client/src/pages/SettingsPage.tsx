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

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Settings</h1>
      <div className="space-y-6">
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6">
          <h2 className="font-semibold text-white mb-2">Timed mode</h2>
          <p className="text-slate-400 text-sm mb-4">
            Optional timer for extra challenge. Your solve time will be recorded.
          </p>
          <button
            onClick={() => handleTimedToggle(!timedMode)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              timedMode ? 'bg-primary-500 text-white' : 'bg-slate-700 text-slate-300'
            }`}
          >
            {timedMode ? 'On' : 'Off'}
          </button>
        </div>
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6">
          <h2 className="font-semibold text-white mb-2">Difficulty</h2>
          <p className="text-slate-400 text-sm mb-4">
            Affects puzzle complexity (1–5). Auto-adjusts based on performance.
          </p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((l) => (
              <button
                key={l}
                onClick={() => handleDifficulty(l)}
                className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                  difficultyLevel === l ? 'bg-primary-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6">
          <h2 className="font-semibold text-white mb-2">Hints</h2>
          <p className="text-slate-400 text-sm">
            {hintsRemaining} remaining today. Resets at midnight.
          </p>
        </div>
      </div>
    </div>
  );
}
