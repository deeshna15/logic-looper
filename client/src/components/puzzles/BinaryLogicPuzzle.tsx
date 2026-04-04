import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/store/hooks';
import { setUserAnswer, markSolved } from '@/store/slices/puzzleSlice';
import { validateSolution } from '@/engine/validator';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  data: { title?: string; a?: number; b?: number; op: string };
  solution: number;
}

export function BinaryLogicPuzzle({ data, solution }: Props) {
  const [choice, setChoice] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const handleCheck = () => {
    if (choice !== 0 && choice !== 1) {
      setFeedback('Pick 0 or 1.');
      return;
    }
    const result = validateSolution('binary_logic' as PuzzleType, data, choice, solution);
    dispatch(setUserAnswer(choice));
    if (result.valid) {
      setFeedback('Correct!');
      dispatch(markSolved());
    } else {
      setFeedback('Re-read the gate: try the truth table for that operator.');
    }
  };

  const isNot = data.op === 'NOT';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {data.title ? <p className="puzzle-kicker">{data.title}</p> : null}
      <p className="text-lg font-medium leading-snug text-ink-100 sm:text-xl">
        Bits are 0 or 1. What is the output?
      </p>
      <div className="rounded-3xl border border-ink-600 bg-ink-850/50 p-5 shadow-card">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xl sm:text-2xl">
          {isNot ? (
            <>
              <span className="text-coral-soft">NOT</span>
              <span className="text-ink-500">(</span>
              <span className="tabular-nums text-accent">{data.a}</span>
              <span className="text-ink-500">)</span>
            </>
          ) : (
            <>
              <span className="tabular-nums text-accent">{data.a}</span>
              <span className="rounded-lg bg-ink-800 px-2 py-0.5 text-sm font-semibold text-paper sm:text-base">
                {data.op}
              </span>
              <span className="tabular-nums text-accent">{data.b}</span>
            </>
          )}
          <span className="text-ink-500">=</span>
          <span className="text-ink-500">?</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {[0, 1].map((bit) => (
          <button
            key={bit}
            type="button"
            onClick={() => {
              setChoice(bit);
              setFeedback(null);
            }}
            className={`min-h-touch min-w-touch rounded-2xl border px-6 font-mono text-lg font-semibold transition-colors ${
              choice === bit
                ? 'border-accent bg-accent/15 text-accent-muted'
                : 'border-ink-600 bg-ink-850/40 text-ink-200 hover:border-ink-500'
            }`}
          >
            {bit}
          </button>
        ))}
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
