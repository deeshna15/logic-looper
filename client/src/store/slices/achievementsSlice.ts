import { createSlice } from '@reduxjs/toolkit';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
}

const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_solve', name: 'First Steps', description: 'Solve your first puzzle', icon: '🎯', unlockedAt: null },
  { id: 'streak_3', name: 'Getting Hot', description: '3-day streak', icon: '🔥', unlockedAt: null },
  { id: 'streak_7', name: 'Week Warrior', description: '7-day streak', icon: '⭐', unlockedAt: null },
  { id: 'streak_30', name: 'Monthly Master', description: '30-day streak', icon: '🏆', unlockedAt: null },
  { id: 'speed_demon', name: 'Speed Demon', description: 'Solve under 60 seconds', icon: '⚡', unlockedAt: null },
  { id: 'hint_free', name: 'No Hints', description: 'Solve without using hints', icon: '🧠', unlockedAt: null },
  { id: 'all_types', name: 'Versatile', description: 'Solve all 5 puzzle types', icon: '🎲', unlockedAt: null },
  { id: 'points_100', name: 'Century', description: 'Earn 100 total points', icon: '💯', unlockedAt: null },
];

interface AchievementsState {
  list: Achievement[];
}

const initialState: AchievementsState = {
  list: ACHIEVEMENTS,
};

const achievementsSlice = createSlice({
  name: 'achievements',
  initialState,
  reducers: {
    unlockAchievement: (state, action) => {
      const a = state.list.find((x) => x.id === action.payload);
      if (a) a.unlockedAt = new Date().toISOString();
    },
    loadAchievements: (state, action) => {
      const loaded = action.payload as { id: string; unlockedAt: string | null }[];
      state.list = state.list.map((a) => {
        const l = loaded.find((x) => x.id === a.id);
        return l ? { ...a, unlockedAt: l.unlockedAt } : a;
      });
    },
  },
});

export const { unlockAchievement, loadAchievements } = achievementsSlice.actions;
export default achievementsSlice.reducer;
