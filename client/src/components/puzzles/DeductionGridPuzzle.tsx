import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setUserAnswer, markSolved } from '@/store/slices/puzzleSlice';
import { validateSolution } from '@/engine/validator';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  data: { rows: string[]; cols: string[]; clues: string[] };
  solution: Record<string, string>;
}

export function DeductionGridPuzzle({ data, solution }: Props) {
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const handleAssign = (row: string, col: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (next[k] === col) delete next[k];
      });
      next[row] = col;
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(assignments).length !== data.rows.length) {
      setFeedback('Assign each row to exactly one column.');
      return;
    }
    const result = validateSolution(
      'deduction_grid' as PuzzleType,
      data,
      assignments,
      solution
    );
    dispatch(setUserAnswer(assignments));
    if (result.valid) {
      setFeedback('Correct!');
      dispatch(markSolved());
    } else {
      setFeedback('Re-check the clues.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <p className="text-slate-300">Match each row to a column using the clues.</p>
      <div className="space-y-2">
        <p className="text-slate-400 text-sm font-medium">Clues:</p>
        <ul className="list-disc list-inside text-slate-300 space-y-1">
          {data.clues.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>
      <div className="space-y-3">
        {data.rows.map((row) => (
          <div key={row} className="flex items-center gap-4">
            <span className="w-20 font-medium text-primary-400">{row}</span>
            <span className="text-slate-500">→</span>
            <select
              value={assignments[row] ?? ''}
              onChange={(e) => handleAssign(row, e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Choose...</option>
              {data.cols.map((col) => (
                <option key={col} value={col}>
                  {col}
                </option>
              ))}
            </select>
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
