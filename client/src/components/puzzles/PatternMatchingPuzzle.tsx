import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setUserAnswer, markSolved } from '@/store/slices/puzzleSlice';
import { validateSolution } from '@/engine/validator';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  data: { title?: string; sequence: string[]; rule: string };
  solution: string;
}

export function PatternMatchingPuzzle({ data, solution }: Props) {
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const answer = input.trim();
    const result = validateSolution('pattern_matching' as PuzzleType, data, answer, solution);
    dispatch(setUserAnswer(answer));
    if (result.valid) {
      setFeedback('Correct!');
      dispatch(markSolved());
    } else {
      setFeedback('Try again — match the same symbol or character the pattern uses.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {data.title ? <p className="puzzle-kicker">{data.title}</p> : null}
      <p className="text-lg font-medium leading-snug text-ink-100 sm:text-xl">
        What comes next?
      </p>
      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        {data.sequence.map((s, i) => (
          <span
            key={i}
            className="flex h-14 min-w-[2.75rem] items-center justify-center rounded-2xl border border-ink-600 bg-ink-850/50 px-3 text-2xl sm:h-16 sm:text-3xl"
          >
            {s}
          </span>
        ))}
        <span className="text-2xl text-ink-500 sm:text-3xl">?</span>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Next in the pattern"
          className="puzzle-input sm:max-w-xs"
          aria-label="Your answer"
          autoCapitalize="characters"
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
