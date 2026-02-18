import { createSlice } from '@reduxjs/toolkit';

interface UserState {
  id: string | null;
  email: string | null;
  isGuest: boolean;
  streakCount: number;
  lastPlayed: string | null;
  totalPoints: number;
}

const initialState: UserState = {
  id: null,
  email: null,
  isGuest: true,
  streakCount: 0,
  lastPlayed: null,
  totalPoints: 0,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.id = action.payload.id;
      state.email = action.payload.email;
      state.isGuest = action.payload.isGuest ?? false;
      state.streakCount = action.payload.streakCount ?? 0;
      state.lastPlayed = action.payload.lastPlayed ?? null;
      state.totalPoints = action.payload.totalPoints ?? 0;
    },
    setGuestMode: (state) => {
      state.isGuest = true;
      state.id = null;
      state.email = null;
    },
    updateStreak: (state, action) => {
      state.streakCount = action.payload;
      state.lastPlayed = new Date().toISOString();
    },
    addPoints: (state, action) => {
      state.totalPoints += action.payload;
    },
    updateStats: (state, action) => {
      if (action.payload.streakCount != null) state.streakCount = action.payload.streakCount;
      if (action.payload.totalPoints != null) state.totalPoints = action.payload.totalPoints;
      if (action.payload.lastPlayed != null) state.lastPlayed = action.payload.lastPlayed;
    },
    resetUser: () => initialState,
  },
});

export const { setUser, setGuestMode, updateStreak, addPoints, updateStats, resetUser } =
  userSlice.actions;
export default userSlice.reducer;
