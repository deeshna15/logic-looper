import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setUserAnswer, markSolved } from '@/store/slices/puzzleSlice';
import { validateSolution } from '@/engine/validator';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  data: { sequence: string[]; rule: string };
  solution: string;
}

export function PatternMatchingPuzzle({ data, solution }: Props) {
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const answer = input.trim();
    const result = validateSolution(
      'pattern_matching' as PuzzleType,
      data,
      answer,
      solution
    );
    dispatch(setUserAnswer(answer));
    if (result.valid) {
      setFeedback('Correct!');
      dispatch(markSolved());
    } else {
      setFeedback('Not quite. Try again!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <p className="text-slate-300">What comes next in the pattern?</p>
      <p className="text-slate-400 text-sm">Hint: {data.rule}</p>
      <div className="flex items-center gap-3 flex-wrap">
        {data.sequence.map((s, i) => (
          <span key={i} className="text-2xl">
            {s}
          </span>
        ))}
        <span className="text-2xl text-slate-500">?</span>
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Your answer"
          className="flex-1 px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-500"
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-semibold transition-colors"
        >
          Check
        </button>
      </form>
      {feedback && (
        <p className={`text-sm ${feedback === 'Correct!' ? 'text-green-400' : 'text-amber-400'}`}>
          {feedback}
        </p>
      )}
    </motion.div>
  );
}
