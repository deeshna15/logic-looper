import { HintButton } from '@/components/HintButton';
import type { PuzzleType } from '@/store/slices/puzzleSlice';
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
  sequence_solver:
    'Compare consecutive terms: look for a constant difference, ratio, square numbers, or a sum-of-two-previous rule.',
  number_matrix:
    'Work row-by-row: once two cells in a row are known, the third is forced. Cross-check columns the same way.',
  deduction_grid:
    'Start from the clue that fixes one person, then use “not” clues to eliminate options for the others.',
  pattern_matching:
    'Decide if the rule is repeating, counting, skipping letters, or stepping by a fixed amount on hidden numbers.',
  binary_logic:
    'AND: both 1 → 1. OR: either 1 → 1. XOR: different bits → 1. NAND/NOR: invert the AND/OR result. NOT: flip 0↔1.',
};

export function PuzzleRenderer({ type, data, solution }: Props) {
  const content = (() => {
    switch (type) {
      case 'sequence_solver':
        return (
          <SequenceSolverPuzzle
            data={data as { title?: string; sequence: number[]; rule: string }}
            solution={solution as number}
          />
        );
      case 'number_matrix':
        return (
          <NumberMatrixPuzzle
            data={data as { title?: string; grid: (number | null)[][]; target: number }}
            solution={solution as number[][]}
          />
        );
      case 'deduction_grid':
        return (
          <DeductionGridPuzzle
            data={data as { title?: string; rows: string[]; cols: string[]; clues: string[] }}
            solution={solution as Record<string, string>}
          />
        );
      case 'pattern_matching':
        return (
          <PatternMatchingPuzzle
            data={data as { title?: string; sequence: string[]; rule: string }}
            solution={solution as string}
          />
        );
      case 'binary_logic':
        return (
          <BinaryLogicPuzzle
            data={data as { title?: string; a?: number; b?: number; op: string }}
            solution={solution as number}
          />
        );
      default:
        return <p className="text-ink-500">Unknown puzzle type: {type}</p>;
    }
  })();

  return (
    <div className="space-y-5">
      {content}
      <HintButton hintMessage={HINT_MESSAGES[type]} />
    </div>
  );
}
