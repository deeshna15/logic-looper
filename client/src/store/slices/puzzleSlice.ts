import { createSlice } from '@reduxjs/toolkit';

export type PuzzleType =
  | 'number_matrix'
  | 'pattern_matching'
  | 'sequence_solver'
  | 'deduction_grid'
  | 'binary_logic';

interface PuzzleState {
  currentDate: string;
  puzzleType: PuzzleType | null;
  puzzleData: unknown;
  solution: unknown;
  userAnswer: unknown;
  isSolved: boolean;
  timeTaken: number;
  hintsUsed: number;
  maxHintsPerDay: number;
  isLoading: boolean;
}

const initialState: PuzzleState = {
  currentDate: '',
  puzzleType: null,
  puzzleData: null,
  solution: null,
  userAnswer: null,
  isSolved: false,
  timeTaken: 0,
  hintsUsed: 0,
  maxHintsPerDay: 3,
  isLoading: false,
};

const puzzleSlice = createSlice({
  name: 'puzzle',
  initialState,
  reducers: {
    setPuzzle: (state, action) => {
      state.currentDate = action.payload.date;
      state.puzzleType = action.payload.type;
      state.puzzleData = action.payload.data;
      state.solution = action.payload.solution;
      state.userAnswer = null;
      state.isSolved = false;
      state.hintsUsed = 0;
    },
    setUserAnswer: (state, action) => {
      state.userAnswer = action.payload;
    },
    markSolved: (state, action) => {
      state.isSolved = true;
      state.timeTaken = action.payload ?? state.timeTaken;
    },
    useHint: (state) => {
      if (state.hintsUsed < state.maxHintsPerDay) {
        state.hintsUsed += 1;
      }
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    resetPuzzle: () => initialState,
  },
});

export const {
  setPuzzle,
  setUserAnswer,
  markSolved,
  useHint,
  setLoading,
  resetPuzzle,
} = puzzleSlice.actions;
export default puzzleSlice.reducer;
