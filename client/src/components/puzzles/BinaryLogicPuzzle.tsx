import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setUserAnswer, markSolved } from '@/store/slices/puzzleSlice';
import { validateSolution } from '@/engine/validator';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  data: { a?: number; b?: number; op: string };
  solution: number;
}

export function BinaryLogicPuzzle({ data, solution }: Props) {
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const answer = parseInt(input, 10);
    if (answer !== 0 && answer !== 1) {
      setFeedback('Enter 0 or 1');
      return;
    }
    const result = validateSolution(
      'binary_logic' as PuzzleType,
      data,
      answer,
      solution
    );
    dispatch(setUserAnswer(answer));
    if (result.valid) {
      setFeedback('Correct!');
      dispatch(markSolved());
    } else {
      setFeedback('Not quite. Recall: AND=both 1, OR=either 1, NOT=flip.');
    }
  };

  const isNot = data.op === 'NOT';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <p className="text-slate-300">What is the output? (Enter 0 or 1)</p>
      <div className="flex items-center gap-3 font-mono text-xl">
        {isNot ? (
          <>
            <span className="text-primary-400">NOT({data.a})</span>
            <span className="text-slate-500">=</span>
          </>
        ) : (
          <>
            <span className="text-primary-400">{data.a}</span>
            <span className="text-amber-400">{data.op}</span>
            <span className="text-primary-400">{data.b}</span>
            <span className="text-slate-500">=</span>
          </>
        )}
        <input
          type="number"
          min={0}
          max={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-16 px-2 py-1 text-center rounded bg-slate-700 border border-slate-600 text-white"
        />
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
