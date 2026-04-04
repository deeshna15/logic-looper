import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setUserAnswer, markSolved } from '@/store/slices/puzzleSlice';
import { validateSolution } from '@/engine/validator';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  data: { title?: string; rows: string[]; cols: string[]; clues: string[] };
  solution: Record<string, string>;
}

export function DeductionGridPuzzle({ data, solution }: Props) {
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const handleAssign = (row: string, col: string) => {
    if (!col) {
      setAssignments((prev) => {
        const next = { ...prev };
        delete next[row];
        return next;
      });
      return;
    }
    setAssignments((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (next[k] === col) delete next[k];
      });
      next[row] = col;
      return next;
    });
  };

  const handleSubmit = () => {
    if (Object.keys(assignments).length !== data.rows.length) {
      setFeedback('Assign every person to exactly one option.');
      return;
    }
    const result = validateSolution('deduction_grid' as PuzzleType, data, assignments, solution);
    dispatch(setUserAnswer(assignments));
    if (result.valid) {
      setFeedback('Correct!');
      dispatch(markSolved());
    } else {
      setFeedback('Some assignment conflicts with a clue — re-read the constraints.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {data.title ? <p className="puzzle-kicker">{data.title}</p> : null}
      <p className="text-lg font-medium leading-snug text-ink-100 sm:text-xl">
        Each person maps to a different choice. Use the clues, then submit.
      </p>
      <div className="rounded-3xl border border-ink-600 bg-ink-850/40 p-4 shadow-inner">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-400">Clues</p>
        <ul className="space-y-2.5 text-sm leading-relaxed text-ink-200">
          {data.clues.map((c, i) => (
            <li key={i} className="flex gap-2">
              <span className="font-mono text-accent">#{i + 1}</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-4">
        {data.rows.map((row) => (
          <div
            key={row}
            className="flex flex-col gap-2 rounded-2xl border border-ink-600/80 bg-ink-900/30 p-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <span className="min-w-[6rem] font-semibold text-accent sm:shrink-0">{row}</span>
            <select
              value={assignments[row] ?? ''}
              onChange={(e) => handleAssign(row, e.target.value)}
              className="puzzle-input cursor-pointer py-3 sm:flex-1"
              aria-label={`Choice for ${row}`}
            >
              <option value="">Select…</option>
              {data.cols.map((col) => (
                <option key={col} value={col}>
                  {col}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <button type="button" onClick={handleSubmit} className="puzzle-btn-primary">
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
