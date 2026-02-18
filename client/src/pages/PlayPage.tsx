import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setPuzzle } from '@/store/slices/puzzleSlice';
import { generateDailyPuzzle } from '@/engine/generator';
import { PuzzleRenderer } from '@/components/puzzles/PuzzleRenderer';
import { usePuzzleComplete } from '@/hooks/usePuzzleComplete';
import { PuzzleTimer } from '@/components/PuzzleTimer';
import { CountdownToMidnight } from '@/components/CountdownToMidnight';
import { ShareButton } from '@/components/ShareButton';

export function PlayPage() {
  usePuzzleComplete();
  const dispatch = useAppDispatch();
  const { currentDate, puzzleType, puzzleData, solution, isSolved, timeTaken } = useAppSelector(
    (s) => s.puzzle
  );

  useEffect(() => {
    const puzzle = generateDailyPuzzle();
    dispatch(setPuzzle(puzzle));
  }, [dispatch]);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <h1 className="text-2xl font-bold text-white">Today&apos;s Puzzle</h1>
        <div className="flex items-center gap-3">
          <PuzzleTimer isSolved={isSolved} />
          <CountdownToMidnight />
        </div>
      </div>
      <motion.div
        className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {!puzzleData ? (
          <div className="text-center py-16 text-slate-500">
            <p>Loading puzzle...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-slate-400 text-sm">
              {puzzleType?.replace(/_/g, ' ')} · {currentDate}
            </p>
            <PuzzleRenderer
              type={puzzleType!}
              data={puzzleData}
              solution={solution}
            />
          </div>
        )}
        {isSolved && (
          <motion.div
            className="mt-6 p-4 rounded-lg bg-green-500/20 border border-green-500/50 flex flex-wrap items-center justify-between gap-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span>🎉 Puzzle solved!</span>
            <ShareButton
              puzzleDate={currentDate}
              puzzleType={puzzleType ?? ''}
              score={Math.max(50, 100 - (timeTaken || 0) / 10)}
              timeTaken={timeTaken || 0}
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
