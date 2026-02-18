import { useEffect, useState, useRef } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { markSolved } from '@/store/slices/puzzleSlice';

interface Props {
  isSolved: boolean;
}

export function PuzzleTimer({ isSolved }: Props) {
  const [seconds, setSeconds] = useState(0);
  const timedMode = useAppSelector((s) => s.settings.timedMode);
  const dispatch = useAppDispatch();
  const solvedRef = useRef(false);

  useEffect(() => {
    if (!timedMode || isSolved) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timedMode, isSolved]);

  useEffect(() => {
    if (isSolved && timedMode && seconds > 0 && !solvedRef.current) {
      solvedRef.current = true;
      dispatch(markSolved(seconds));
    }
  }, [isSolved, timedMode, seconds, dispatch]);

  if (!timedMode) return null;
  return (
    <div className="text-sm text-slate-400 font-mono">
      ⏱ {Math.floor(seconds / 60)}:{(seconds % 60).toString().padStart(2, '0')}
    </div>
  );
}
