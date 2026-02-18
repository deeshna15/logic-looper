import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setUserAnswer, markSolved } from '@/store/slices/puzzleSlice';
import { validateSolution } from '@/engine/validator';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  data: { grid: (number | null)[][]; target: number };
  solution: number[][];
}

export function NumberMatrixPuzzle({ data, solution }: Props) {
  const [grid, setGrid] = useState<(number | null)[][]>(
    data.grid.map((row) => row.map((c) => c))
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const updateCell = (r: number, c: number, v: number | null) => {
    const next = grid.map((row, ri) =>
      row.map((cell, ci) => (ri === r && ci === c ? v : cell))
    );
    setGrid(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateSolution(
      'number_matrix' as PuzzleType,
      data,
      grid,
      solution
    );
    dispatch(setUserAnswer(grid));
    if (result.valid) {
      setFeedback('Correct!');
      dispatch(markSolved());
    } else {
      setFeedback('Check your numbers. Each row and column should sum correctly.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <p className="text-slate-300">
        Fill the blanks so each row and column sums to <strong>{data.target}</strong>.
      </p>
      <div className="inline-grid gap-1 p-2 bg-slate-800/50 rounded-lg">
        {grid.map((row, r) => (
          <div key={r} className="flex gap-1">
            {row.map((cell, c) => (
              <input
                key={c}
                type="number"
                min={1}
                max={9}
                value={cell ?? ''}
                onChange={(e) => {
                  const v = e.target.value;
                  updateCell(r, c, v === '' ? null : parseInt(v, 10));
                }}
                readOnly={data.grid[r][c] !== null}
                className={`w-12 h-12 text-center text-lg font-mono rounded border ${
                  data.grid[r][c] !== null
                    ? 'bg-slate-700/50 border-slate-600 text-slate-400'
                    : 'bg-slate-700 border-slate-500 text-white focus:ring-2 focus:ring-primary-500'
                }`}
              />
            ))}
          </div>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        className="px-6 py-2 rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-semibold"
      >
        Check
      </button>
      {feedback && (
        <p className={`text-sm ${feedback === 'Correct!' ? 'text-green-400' : 'text-amber-400'}`}>
          {feedback}
        </p>
      )}
    </motion.div>
  );
}
