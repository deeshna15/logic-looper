import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setUserAnswer, markSolved } from '@/store/slices/puzzleSlice';
import { validateSolution } from '@/engine/validator';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  data: { title?: string; grid: (number | null)[][]; target: number };
  solution: number[][];
}

const cellBase =
  'flex h-12 w-12 items-center justify-center rounded-xl border text-center font-mono text-lg tabular-nums sm:h-14 sm:w-14 sm:text-xl';

export function NumberMatrixPuzzle({ data, solution }: Props) {
  const [grid, setGrid] = useState<(number | null)[][]>(() =>
    data.grid.map((row) => row.map((c) => c))
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const updateCell = (r: number, c: number, v: number | null) => {
    setGrid((prev) =>
      prev.map((row, ri) => row.map((cell, ci) => (ri === r && ci === c ? v : cell)))
    );
  };

  const handleCheck = () => {
    const result = validateSolution('number_matrix' as PuzzleType, data, grid, solution);
    dispatch(setUserAnswer(grid));
    if (result.valid) {
      setFeedback('Correct!');
      dispatch(markSolved());
    } else {
      setFeedback('Rows and columns must each add up to the target. Double-check the blanks.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {data.title ? <p className="puzzle-kicker">{data.title}</p> : null}
      <p className="text-lg font-medium leading-snug text-ink-100 sm:text-xl">
        Fill empty cells so <span className="text-accent">every row and column</span> sums to{' '}
        <span className="font-mono font-semibold text-paper">{data.target}</span>.
      </p>
      <div
        className="inline-grid gap-2 rounded-3xl border border-ink-600 bg-ink-850/60 p-3 shadow-card"
        style={{ gridTemplateColumns: `repeat(${grid[0]?.length ?? 3}, minmax(0, 1fr))` }}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const locked = data.grid[r]![c] !== null;
            return (
              <input
                key={`${r}-${c}`}
                type="text"
                inputMode="numeric"
                maxLength={2}
                value={cell ?? ''}
                onChange={(e) => {
                  const v = e.target.value.trim();
                  if (v === '') {
                    updateCell(r, c, null);
                    return;
                  }
                  const n = parseInt(v, 10);
                  updateCell(r, c, Number.isNaN(n) ? null : n);
                }}
                readOnly={locked}
                aria-label={locked ? `Given ${cell}` : 'Empty cell'}
                className={`${cellBase} ${
                  locked
                    ? 'border-ink-600 bg-ink-800/80 text-ink-400'
                    : 'border-accent/35 bg-ink-900/50 text-ink-100 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25'
                }`}
              />
            );
          })
        )}
      </div>
      <button type="button" onClick={handleCheck} className="puzzle-btn-primary">
        Check answer
      </button>
      {feedback ? (
        <p
          className={`text-sm font-medium ${
            feedback === 'Correct!' ? 'text-accent-muted' : 'text-coral-soft'
          }`}
        >
          {feedback}
        </p>
      ) : null}
    </motion.div>
  );
}
