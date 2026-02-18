import { createSlice } from '@reduxjs/toolkit';

export interface DayActivity {
  date: string;
  solved: boolean;
  score: number;
  timeTaken?: number;
}

interface StreakState {
  heatmapData: Record<string, DayActivity>;
  currentStreak: number;
  longestStreak: number;
}

const initialState: StreakState = {
  heatmapData: {},
  currentStreak: 0,
  longestStreak: 0,
};

const streakSlice = createSlice({
  name: 'streak',
  initialState,
  reducers: {
    setHeatmapData: (state, action) => {
      state.heatmapData = action.payload;
    },
    addDayActivity: (state, action) => {
      const { date, solved, score, timeTaken } = action.payload;
      state.heatmapData[date] = { date, solved, score, timeTaken };
    },
    setStreaks: (state, action) => {
      state.currentStreak = action.payload.current ?? state.currentStreak;
      state.longestStreak = action.payload.longest ?? state.longestStreak;
    },
    setCurrentStreak: (state, action) => {
      state.currentStreak = action.payload;
    },
    setLongestStreak: (state, action) => {
      state.longestStreak = Math.max(state.longestStreak, action.payload);
    },
    resetStreak: () => initialState,
  },
});

export const { setHeatmapData, addDayActivity, setStreaks, setCurrentStreak, setLongestStreak, resetStreak } =
  streakSlice.actions;
export default streakSlice.reducer;
