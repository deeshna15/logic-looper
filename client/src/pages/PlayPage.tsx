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

function formatPuzzleLabel(type: string | null) {
  if (!type) return '';
  return type.replace(/_/g, ' ');
}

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

  const dataObj = puzzleData as { title?: string } | null;

  return (
    <div className="mx-auto max-w-xl lg:max-w-2xl">
      <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="puzzle-kicker mb-1">Daily challenge</p>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
            {dataObj?.title ?? "Today's puzzle"}
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            {formatPuzzleLabel(puzzleType)} · {currentDate || '…'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-ink-600/80 bg-ink-850/30 px-3 py-2 text-sm text-ink-300">
          <PuzzleTimer isSolved={isSolved} />
          <CountdownToMidnight />
        </div>
      </header>

      <motion.article
        className="rounded-3xl border border-ink-600/70 bg-ink-850/35 p-5 shadow-card sm:p-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        {!puzzleData ? (
          <div className="py-16 text-center text-ink-500">
            <p className="animate-pulse">Preparing your puzzle…</p>
          </div>
        ) : (
          <PuzzleRenderer type={puzzleType!} data={puzzleData} solution={solution} />
        )}

        {isSolved ? (
          <motion.div
            className="mt-8 flex flex-col gap-4 rounded-2xl border border-accent/30 bg-accent/10 p-4 sm:flex-row sm:items-center sm:justify-between"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <p className="font-medium text-accent-muted">Solved — nice work.</p>
            <ShareButton
              puzzleDate={currentDate}
              puzzleType={puzzleType ?? ''}
              score={Math.max(50, 100 - (timeTaken || 0) / 10)}
              timeTaken={timeTaken || 0}
            />
          </motion.div>
        ) : null}
      </motion.article>
    </div>
  );
}
