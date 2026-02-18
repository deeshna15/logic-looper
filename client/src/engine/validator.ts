import type { PuzzleType } from './generator';

/**
 * Validate user's solution client-side.
 * No server round-trip required.
 */
export function validateSolution(
  puzzleType: PuzzleType,
  _puzzleData: unknown,
  userAnswer: unknown,
  expectedSolution: unknown
): { valid: boolean; message?: string } {
  if (userAnswer === undefined || userAnswer === null) {
    return { valid: false, message: 'No answer provided' };
  }

  switch (puzzleType) {
    case 'sequence_solver':
    case 'binary_logic':
      return Number(userAnswer) === Number(expectedSolution)
        ? { valid: true }
        : { valid: false };
    case 'pattern_matching': {
      const u = String(userAnswer).trim();
      const e = String(expectedSolution).trim();
      return u === e ? { valid: true } : { valid: false };
    }
    case 'deduction_grid': {
      const u = JSON.stringify(userAnswer as object);
      const e = JSON.stringify(expectedSolution as object);
      return u === e ? { valid: true } : { valid: false };
    }
    case 'number_matrix': {
      const ug = userAnswer as (number | null)[][];
      const eg = expectedSolution as number[][];
      if (!Array.isArray(ug) || !Array.isArray(eg)) return { valid: false };
      for (let r = 0; r < eg.length; r++) {
        for (let c = 0; c < eg[r].length; c++) {
          if (Number(ug[r]?.[c]) !== eg[r][c]) return { valid: false };
        }
      }
      return { valid: true };
    }
    default:
      return JSON.stringify(userAnswer) === JSON.stringify(expectedSolution)
        ? { valid: true }
        : { valid: false };
  }
}
