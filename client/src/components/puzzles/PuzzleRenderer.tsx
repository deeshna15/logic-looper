import type { PuzzleType } from '@/store/slices/puzzleSlice';
import { HintButton } from '@/components/HintButton';
import { SequenceSolverPuzzle } from './SequenceSolverPuzzle';
import { NumberMatrixPuzzle } from './NumberMatrixPuzzle';
import { DeductionGridPuzzle } from './DeductionGridPuzzle';
import { PatternMatchingPuzzle } from './PatternMatchingPuzzle';
import { BinaryLogicPuzzle } from './BinaryLogicPuzzle';

interface Props {
  type: PuzzleType;
  data: unknown;
  solution: unknown;
}

const HINT_MESSAGES: Record<PuzzleType, string> = {
  sequence_solver: 'Look at the difference between consecutive numbers.',
  number_matrix: 'Each row and column must sum to the target.',
  deduction_grid: 'Use process of elimination—one clue often narrows multiple options.',
  pattern_matching: 'Count or compare each element to spot the rule.',
  binary_logic: 'AND: both 1 = 1. OR: either 1 = 1. NOT: flip 0↔1.',
};

export function PuzzleRenderer({ type, data, solution }: Props) {
  const content = (() => {
  switch (type) {
    case 'sequence_solver':
      return (
        <SequenceSolverPuzzle
          data={data as { sequence: number[]; rule: string }}
          solution={solution as number}
        />
      );
    case 'number_matrix':
      return (
        <NumberMatrixPuzzle
          data={data as { grid: (number | null)[][]; target: number }}
          solution={solution as (number | null)[][]}
        />
      );
    case 'deduction_grid':
      return (
        <DeductionGridPuzzle
          data={data as { rows: string[]; cols: string[]; clues: string[] }}
          solution={solution as Record<string, string>}
        />
      );
    case 'pattern_matching':
      return (
        <PatternMatchingPuzzle
          data={data as { sequence: string[]; rule: string }}
          solution={solution as string}
        />
      );
    case 'binary_logic':
      return (
        <BinaryLogicPuzzle
          data={data as { a?: number; b?: number; op: string }}
          solution={solution as number}
        />
      );
    default:
      return <p className="text-slate-500">Unknown puzzle type: {type}</p>;
  }
  })();

  return (
    <div>
      {content}
      <HintButton puzzleType={type} hintMessage={HINT_MESSAGES[type]} />
    </div>
  );
}
