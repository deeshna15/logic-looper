import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import puzzleReducer from './slices/puzzleSlice';
import streakReducer from './slices/streakSlice';
import achievementsReducer from './slices/achievementsSlice';
import settingsReducer from './slices/settingsSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    puzzle: puzzleReducer,
    streak: streakReducer,
    achievements: achievementsReducer,
    settings: settingsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
