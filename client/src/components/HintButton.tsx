import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { useHint } from '@/store/slices/puzzleSlice';
import { decrementHints } from '@/store/slices/settingsSlice';
interface Props {
  hintMessage: string;
}

export function HintButton({ hintMessage }: Props) {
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
    <div className="border-t border-ink-700/80 pt-5">
      {revealed ? (
        <p className="text-sm leading-relaxed text-ink-200">
          <span className="font-semibold text-accent-muted">Hint: </span>
          {hintMessage}
        </p>
      ) : (
        <button
          type="button"
          onClick={handleHint}
          className="text-sm font-medium text-ink-400 underline decoration-ink-600 underline-offset-4 transition-colors hover:text-accent-muted"
        >
          Need a hint? ({hintsRemaining} left today)
        </button>
      )}
      {hintsUsed > 0 && !revealed ? (
        <p className="mt-1 text-xs text-ink-500">Hints used this puzzle: {hintsUsed}</p>
      ) : null}
    </div>
  );
}
