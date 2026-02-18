import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import {
  setUser,
  setGuestMode,
} from '@/store/slices/userSlice';
import { setHeatmapData, setStreaks } from '@/store/slices/streakSlice';
import { loadAchievements } from '@/store/slices/achievementsSlice';
import { getAchievements, saveAchievements } from '@/engine/storage';
import { loadSettings } from '@/store/slices/settingsSlice';
import {
  loadUser,
  loadHeatmap,
  loadSettings as loadSettingsFromStorage,
} from '@/services/persistenceService';
import { fetchAuthUser } from '@/services/authService';
import { computeCurrentStreak, computeLongestStreak } from '@/services/streakService';
import { getTodayDate } from '@/services/dailyService';

export function useAppInit() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    async function init() {
      const [serverUser, localUser, heatmap, settings] = await Promise.all([
        fetchAuthUser(),
        loadUser(),
        loadHeatmap(),
        loadSettingsFromStorage(),
      ]);

      if (serverUser) {
        dispatch(setUser(serverUser));
      } else if (localUser) {
        dispatch(setUser(localUser));
      } else {
        dispatch(setGuestMode());
      }

      dispatch(setHeatmapData(heatmap));
      dispatch(
        setStreaks({
          current: computeCurrentStreak(heatmap),
          longest: computeLongestStreak(heatmap),
        })
      );

      const today = getTodayDate();
      const savedAchievements = await getAchievements();
      if (savedAchievements?.length) {
        dispatch(loadAchievements(savedAchievements));
      }

      const hintsReset = settings.hintsResetDate !== today;
      dispatch(
        loadSettings({
          hintsRemaining: hintsReset ? 3 : settings.hintsRemaining,
          hintsResetDate: hintsReset ? today : settings.hintsResetDate,
          difficultyLevel: settings.difficultyLevel,
          timedModeEnabled: settings.timedModeEnabled,
        })
      );
    }
    init();
  }, [dispatch]);
}
