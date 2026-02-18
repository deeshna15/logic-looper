import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { useHint } from '@/store/slices/puzzleSlice';
import { decrementHints } from '@/store/slices/settingsSlice';
import type { PuzzleType } from '@/store/slices/puzzleSlice';

interface Props {
  puzzleType: PuzzleType;
  hintMessage: string;
}

export function HintButton({ puzzleType, hintMessage }: Props) {
  const [revealed, setRevealed] = useState(false);
  const dispatch = useAppDispatch();
  const { hintsRemaining } = useAppSelector((s) => s.settings);
  const { hintsUsed } = useAppSelector((s) => s.puzzle);

  const handleHint = () => {
    if (hintsRemaining <= 0 || revealed) return;
    dispatch(useHint());
    dispatch(decrementHints());
    setRevealed(true);
  };

  if (hintsRemaining <= 0 && !revealed) return null;

  return (
    <div className="mt-2">
      {revealed ? (
        <p className="text-sm text-amber-400/90">💡 {hintMessage}</p>
      ) : (
        <button
          onClick={handleHint}
          className="text-sm text-slate-400 hover:text-amber-400 transition-colors"
        >
          Use hint ({hintsRemaining} left)
        </button>
      )}
    </div>
  );
}
