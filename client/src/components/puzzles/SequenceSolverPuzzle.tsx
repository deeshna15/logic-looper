import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setUserAnswer, markSolved } from '@/store/slices/puzzleSlice';
import { validateSolution } from '@/engine/validator';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  data: { title?: string; sequence: number[]; rule: string };
  solution: number;
}

export function SequenceSolverPuzzle({ data, solution }: Props) {
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const answer = parseInt(input, 10);
    if (Number.isNaN(answer)) {
      setFeedback('Enter a whole number.');
      return;
    }
    const result = validateSolution('sequence_solver' as PuzzleType, data, answer, solution);
    dispatch(setUserAnswer(answer));
    if (result.valid) {
      setFeedback('Correct!');
      dispatch(markSolved());
    } else {
      setFeedback('Not quite — try another relationship between terms.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {data.title ? <p className="puzzle-kicker">{data.title}</p> : null}
      <p className="text-lg font-medium leading-snug text-ink-100 sm:text-xl">
        Which number continues the sequence?
      </p>
      <div className="flex flex-wrap items-end gap-x-3 gap-y-2">
        {data.sequence.map((n, i) => (
          <span
            key={i}
            className="font-mono text-2xl font-semibold tabular-nums text-accent sm:text-3xl"
          >
            {n}
          </span>
        ))}
        <span className="font-mono text-2xl text-ink-500 sm:text-3xl">?</span>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <input
          type="text"
          inputMode="numeric"
          pattern="-?[0-9]*"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Next number"
          className="puzzle-input sm:max-w-xs"
          aria-label="Your answer"
        />
        <button type="submit" className="puzzle-btn-primary w-full sm:w-auto">
          Check answer
        </button>
      </form>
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
