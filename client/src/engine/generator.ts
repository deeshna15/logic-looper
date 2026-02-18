import CryptoJS from 'crypto-js';
import dayjs from 'dayjs';

export type PuzzleType =
  | 'number_matrix'
  | 'pattern_matching'
  | 'sequence_solver'
  | 'deduction_grid'
  | 'binary_logic';

const PUZZLE_TYPES: PuzzleType[] = [
  'number_matrix',
  'pattern_matching',
  'sequence_solver',
  'deduction_grid',
  'binary_logic',
];

function getDateSeed(date: string): string {
  return CryptoJS.SHA256(`logic-looper-${date}`).toString();
}

function getPuzzleTypeForDate(date: string): PuzzleType {
  const seed = getDateSeed(date);
  const index = parseInt(seed.slice(0, 8), 16) % PUZZLE_TYPES.length;
  return PUZZLE_TYPES[index];
}

function seededRandom(seed: string, index: number): number {
  const h = CryptoJS.SHA256(seed + index).toString();
  return parseInt(h.slice(0, 8), 16) / 0xffffffff;
}

/**
 * Generate today's puzzle deterministically based on date.
 * Same date = same puzzle for all users.
 */
export function generateDailyPuzzle(date?: string) {
  const targetDate = date || dayjs().format('YYYY-MM-DD');
  const type = getPuzzleTypeForDate(targetDate);
  const seed = getDateSeed(targetDate);

  const { data: puzzleData, solution } = generatePuzzleByType(type, seed);

  return {
    date: targetDate,
    type,
    data: puzzleData,
    solution,
  };
}

function generatePuzzleByType(type: PuzzleType, seed: string) {
  switch (type) {
    case 'sequence_solver':
      return generateSequencePuzzle(seed);
    case 'number_matrix':
      return generateNumberMatrixPuzzle(seed);
    case 'deduction_grid':
      return generateDeductionGridPuzzle(seed);
    case 'pattern_matching':
      return generatePatternPuzzle(seed);
    case 'binary_logic':
      return generateBinaryLogicPuzzle(seed);
    default:
      return generateSequencePuzzle(seed);
  }
}

// Sequence: arithmetic or geometric, fill the blank
function generateSequencePuzzle(seed: string) {
  const variants = [
    { seq: [2, 4, 6, 8], next: 10, rule: 'Add 2' },
    { seq: [1, 3, 6, 10], next: 15, rule: 'Add 2, 3, 4...' },
    { seq: [5, 10, 20, 40], next: 80, rule: 'Double' },
    { seq: [3, 6, 12, 24], next: 48, rule: 'Double' },
    { seq: [1, 4, 9, 16], next: 25, rule: 'Squares (1², 2²...)' },
  ];
  const i = Math.floor(seededRandom(seed, 0) * variants.length);
  const v = variants[i];
  return {
    data: { sequence: v.seq, rule: v.rule },
    solution: v.next,
  };
}

// 3x3 number matrix - fill blanks so rows/cols sum to 15
function generateNumberMatrixPuzzle(seed: string) {
  const puzzles = [
    {
      grid: [[2, null, 6], [9, 5, null], [null, 3, 8]],
      target: 15,
      solution: [[2, 7, 6], [9, 5, 1], [4, 3, 8]],
    },
    {
      grid: [[8, null, 4], [null, 5, 9], [6, 7, null]],
      target: 15,
      solution: [[8, 3, 4], [1, 5, 9], [6, 7, 2]],
    },
  ];
  const i = Math.floor(seededRandom(seed, 1) * puzzles.length);
  const p = puzzles[i];
  return { data: { grid: p.grid, target: p.target }, solution: p.solution };
}

// Deduction: match attributes (e.g. Who has which color?)
function generateDeductionGridPuzzle(seed: string) {
  const puzzles = [
    {
      rows: ['Alice', 'Bob', 'Carol'],
      cols: ['Red', 'Blue', 'Green'],
      clues: ['Alice is not Blue', 'Bob has Green', 'Carol is not Red'],
      solution: { Alice: 'Red', Bob: 'Green', Carol: 'Blue' },
    },
    {
      rows: ['X', 'Y', 'Z'],
      cols: ['1', '2', '3'],
      clues: ['X ≠ 2', 'Y = 3', 'Z ≠ 1'],
      solution: { X: '1', Y: '3', Z: '2' },
    },
  ];
  const i = Math.floor(seededRandom(seed, 2) * puzzles.length);
  const p = puzzles[i];
  return { data: { rows: p.rows, cols: p.cols, clues: p.clues }, solution: p.solution };
}

// Pattern: which shape/symbol comes next?
function generatePatternPuzzle(seed: string) {
  const patterns = [
    { sequence: ['1', '2', '3', '4'], next: '5', rule: 'Counting up' },
    { sequence: ['○', '●', '○', '●'], next: '○', rule: 'Alternating' },
    { sequence: ['▲', '▼', '▲', '▼'], next: '▲', rule: 'Alternating triangles' },
    { sequence: ['A', 'B', 'C', 'D'], next: 'E', rule: 'Alphabet' },
    { sequence: ['2', '4', '6', '8'], next: '10', rule: 'Add 2' },
  ];
  const i = Math.floor(seededRandom(seed, 3) * patterns.length);
  const p = patterns[i];
  return { data: { sequence: p.sequence, rule: p.rule }, solution: p.next };
}

// Binary logic: AND/OR/NOT gate
function generateBinaryLogicPuzzle(seed: string) {
  const gates = [
    { a: 1, b: 0, op: 'AND', answer: 0 },
    { a: 1, b: 1, op: 'OR', answer: 1 },
    { a: 0, b: 1, op: 'AND', answer: 0 },
    { a: 1, b: 0, op: 'OR', answer: 1 },
    { a: 1, op: 'NOT', answer: 0 },
    { a: 0, op: 'NOT', answer: 1 },
  ];
  const i = Math.floor(seededRandom(seed, 4) * gates.length);
  const g = gates[i];
  return { data: g, solution: g.answer };
}
