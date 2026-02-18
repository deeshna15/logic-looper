import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  addDayActivity,
  setStreaks,
  setCurrentStreak,
  setLongestStreak,
} from '@/store/slices/streakSlice';
import { addPoints, updateStats } from '@/store/slices/userSlice';
import { unlockAchievement } from '@/store/slices/achievementsSlice';
import { persistProgress } from '@/services/persistenceService';
import { computeCurrentStreak, computeLongestStreak } from '@/services/streakService';
import { loadUser, saveUser } from '@/services/persistenceService';

export function usePuzzleComplete() {
  const dispatch = useAppDispatch();
  const { isSolved, currentDate, timeTaken } = useAppSelector((s) => s.puzzle);
  const { heatmapData } = useAppSelector((s) => s.streak);
  const user = useAppSelector((s) => s.user);
  const totalPoints = user.totalPoints;
  const processedRef = useRef(false);

  useEffect(() => {
    if (!isSolved || !currentDate || processedRef.current) return;
    processedRef.current = true;

    const score = Math.max(50, 100 - (timeTaken || 0) / 10);

    async function onSolve() {
      await persistProgress({
        date: currentDate,
        solved: true,
        score: Math.round(score),
        timeTaken,
      });

      const updatedHeatmap = { ...heatmapData, [currentDate]: { date: currentDate, solved: true, score: Math.round(score), timeTaken } };
      dispatch(addDayActivity({ date: currentDate, solved: true, score: Math.round(score), timeTaken }));
      dispatch(addPoints(Math.round(score)));

      const newStreak = computeCurrentStreak(updatedHeatmap);
      const longest = computeLongestStreak(updatedHeatmap);
      dispatch(setStreaks({ current: newStreak, longest }));
      dispatch(setCurrentStreak(newStreak));
      dispatch(setLongestStreak(longest));
      dispatch(updateStats({ streakCount: newStreak, totalPoints: totalPoints + Math.round(score), lastPlayed: new Date().toISOString() }));

      const currentUser = await loadUser();
      saveUser({
        id: currentUser?.id ?? null,
        email: currentUser?.email ?? null,
        isGuest: currentUser?.isGuest ?? true,
        streakCount: newStreak,
        lastPlayed: new Date().toISOString(),
        totalPoints: totalPoints + Math.round(score),
      });

      if (newStreak >= 1) dispatch(unlockAchievement('first_solve'));
      if (newStreak >= 3) dispatch(unlockAchievement('streak_3'));
      if (newStreak >= 7) dispatch(unlockAchievement('streak_7'));
      if (newStreak >= 30) dispatch(unlockAchievement('streak_30'));
      if (timeTaken && timeTaken < 60) dispatch(unlockAchievement('speed_demon'));
      if (totalPoints + score >= 100) dispatch(unlockAchievement('points_100'));
    }

    onSolve();
  }, [isSolved, currentDate, timeTaken, dispatch, heatmapData, totalPoints]);
}
