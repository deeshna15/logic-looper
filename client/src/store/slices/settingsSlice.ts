import { createSlice } from '@reduxjs/toolkit';

interface SettingsState {
  hintsRemaining: number;
  hintsResetDate: string;
  difficultyLevel: number;
  timedMode: boolean;
}

const initialState: SettingsState = {
  hintsRemaining: 3,
  hintsResetDate: new Date().toISOString().slice(0, 10),
  difficultyLevel: 1,
  timedMode: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setHints: (state, action) => {
      state.hintsRemaining = action.payload.remaining;
      state.hintsResetDate = action.payload.resetDate;
    },
    decrementHints: (state) => {
      if (state.hintsRemaining > 0) state.hintsRemaining--;
    },
    setDifficulty: (state, action) => {
      state.difficultyLevel = Math.max(1, Math.min(5, action.payload));
    },
    setTimedMode: (state, action) => {
      state.timedMode = action.payload;
    },
    loadSettings: (state, action) => {
      if (action.payload) {
        state.hintsRemaining = action.payload.hintsRemaining ?? state.hintsRemaining;
        state.hintsResetDate = action.payload.hintsResetDate ?? state.hintsResetDate;
        state.difficultyLevel = action.payload.difficultyLevel ?? state.difficultyLevel;
        state.timedMode = action.payload.timedModeEnabled ?? state.timedMode;
      }
    },
  },
});

export const { setHints, decrementHints, setDifficulty, setTimedMode, loadSettings } =
  settingsSlice.actions;
export default settingsSlice.reducer;
