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

const NAME_POOL = ['Casey', 'Devon', 'Riley', 'Jordan', 'Quinn', 'Avery', 'Skyler', 'Reese'];
const THEME_COLS = ['Mint', 'Amber', 'Violet', 'Coral', 'Azure', 'Ochre'];

export function getDateSeed(date: string): string {
  return CryptoJS.SHA256(`logic-looper-${date}`).toString();
}

export function seededRandom(seed: string, index: number): number {
  const h = CryptoJS.SHA256(`${seed}:${index}`).toString();
  return parseInt(h.slice(0, 8), 16) / 0xffffffff;
}

function pickInt(seed: string, index: number, min: number, max: number): number {
  return min + Math.floor(seededRandom(seed, index) * (max - min + 1));
}

function shuffleIndices(seed: string, baseIndex: number, n: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = pickInt(seed, baseIndex * 1000 + i, 0, i);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleArray<T>(seed: string, baseIndex: number, items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = pickInt(seed, baseIndex * 50 + i, 0, i);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

function getPuzzleTypeForDate(date: string): PuzzleType {
  const seed = getDateSeed(date);
  const index = parseInt(seed.slice(0, 8), 16) % PUZZLE_TYPES.length;
  return PUZZLE_TYPES[index];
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

/** Triangular numbers t(n) = n(n+1)/2 */
function triangular(n: number): number {
  return (n * (n + 1)) / 2;
}

function generateSequencePuzzle(seed: string) {
  const kind = (['arithmetic', 'geometric', 'triangular', 'fibonacci', 'squares'] as const)[
    pickInt(seed, 11, 0, 4)
  ];

  let sequence: number[] = [];
  let next: number;
  let ruleForHint: string;

  switch (kind) {
    case 'arithmetic': {
      const start = pickInt(seed, 12, 2, 14);
      const step = pickInt(seed, 13, 2, 8);
      sequence = [0, 1, 2, 3, 4].map((i) => start + i * step);
      next = start + 5 * step;
      ruleForHint = `Each term adds ${step} to the previous (starting from ${start}).`;
      break;
    }
    case 'geometric': {
      const ratio = pickInt(seed, 14, 2, 3);
      const start = pickInt(seed, 15, 2, 4);
      sequence = [0, 1, 2, 3, 4].map((i) => start * ratio ** i);
      next = start * ratio ** 5;
      ruleForHint = `Each term is multiplied by ${ratio}.`;
      break;
    }
    case 'triangular': {
      const offset = pickInt(seed, 16, 1, 4);
      sequence = [1, 2, 3, 4, 5].map((n) => triangular(n + offset - 1));
      next = triangular(6 + offset - 1);
      ruleForHint = 'Triangular numbers: 1, 1+2, 1+2+3, … (shifted by a fixed offset).';
      break;
    }
    case 'fibonacci': {
      let a = pickInt(seed, 17, 1, 6);
      let b = pickInt(seed, 18, 1, 6);
      sequence = [a, b];
      for (let i = 2; i < 5; i++) {
        sequence.push(sequence[i - 2]! + sequence[i - 1]!);
      }
      next = sequence[3]! + sequence[4]!;
      ruleForHint = 'Each term is the sum of the two before it (generalized Fibonacci).';
      break;
    }
    case 'squares': {
      const shift = pickInt(seed, 19, 0, 3);
      sequence = [1, 2, 3, 4, 5].map((n) => (n + shift) ** 2);
      next = (6 + shift) ** 2;
      ruleForHint = 'Perfect squares with a consistent index shift.';
      break;
    }
  }

  return {
    data: {
      title: 'Number stream',
      kind,
      sequence,
      rule: ruleForHint,
    },
    solution: next,
  };
}

function partialGridValid(grid: number[][], target: number): boolean {
  for (let r = 0; r < 3; r++) {
    let sum = 0;
    let filled = 0;
    for (let c = 0; c < 3; c++) {
      const v = grid[r]![c]!;
      if (v !== 0) {
        sum += v;
        filled++;
      }
    }
    if (filled === 3 && sum !== target) return false;
    if (filled < 3 && sum >= target) return false;
  }
  for (let c = 0; c < 3; c++) {
    let sum = 0;
    let filled = 0;
    for (let r = 0; r < 3; r++) {
      const v = grid[r]![c]!;
      if (v !== 0) {
        sum += v;
        filled++;
      }
    }
    if (filled === 3 && sum !== target) return false;
    if (filled < 3 && sum >= target) return false;
  }
  return true;
}

function fillGrid(grid: number[][], pos: number, target: number, seed: string): boolean {
  if (pos === 9) {
    for (let r = 0; r < 3; r++) {
      const rs = grid[r]!.reduce((acc, v) => acc + v, 0);
      if (rs !== target) return false;
    }
    for (let c = 0; c < 3; c++) {
      const cs = grid[0]![c]! + grid[1]![c]! + grid[2]![c]!;
      if (cs !== target) return false;
    }
    return true;
  }
  const r = Math.floor(pos / 3);
  const c = pos % 3;
  if (grid[r]![c]! !== 0) return fillGrid(grid, pos + 1, target, seed);
  const order = shuffleIndices(seed, pos + 40, 9).map((i) => i + 1);
  for (const v of order) {
    grid[r]![c] = v;
    if (partialGridValid(grid, target) && fillGrid(grid, pos + 1, target, seed)) return true;
    grid[r]![c] = 0;
  }
  return false;
}

function generateSolvedGrid(seed: string, target: number): number[][] | null {
  const grid = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  return fillGrid(grid, 0, target, seed) ? grid : null;
}

function generateNumberMatrixPuzzle(seed: string) {
  const targetOrder = shuffleIndices(seed, 50, 7).map((i) => 12 + i);
  let solution: number[][] | null = null;
  let target = 15;
  for (const t of targetOrder) {
    solution = generateSolvedGrid(`${seed}-t${t}`, t);
    if (solution) {
      target = t;
      break;
    }
  }
  if (!solution) {
    solution = [
      [2, 7, 6],
      [9, 5, 1],
      [4, 3, 8],
    ];
    target = 15;
  }

  const grid = solution.map((row) => row.map((cell) => cell as number | null));
  const positions = shuffleIndices(seed, 60, 9);
  const blankCount = 3 + pickInt(seed, 61, 0, 1);
  for (let k = 0; k < blankCount; k++) {
    const p = positions[k]!;
    const r = Math.floor(p / 3);
    const c = p % 3;
    grid[r]![c] = null;
  }

  return {
    data: {
      title: 'Balance grid',
      grid,
      target,
    },
    solution,
  };
}

function generateDeductionGridPuzzle(seed: string) {
  const nameIdx = shuffleIndices(seed, 70, NAME_POOL.length).slice(0, 3);
  const colIdx = shuffleIndices(seed, 71, THEME_COLS.length).slice(0, 3);
  const rows = nameIdx.map((i) => NAME_POOL[i]!);
  const cols = colIdx.map((i) => THEME_COLS[i]!);

  const perm = shuffleIndices(seed, 72, 3);
  const solution: Record<string, string> = {};
  rows.forEach((row, i) => {
    solution[row] = cols[perm[i]!]!;
  });

  const clues: string[] = [];
  const directRow = rows[pickInt(seed, 73, 0, 2)]!;
  clues.push(`${directRow} maps to ${solution[directRow]}.`);

  for (const row of rows) {
    if (row === directRow) continue;
    const wrong = cols.filter((c) => c !== solution[row]);
    const pickWrong = wrong[pickInt(seed, 74 + row.charCodeAt(0), 0, wrong.length - 1)]!;
    clues.push(`${row} is not ${pickWrong}.`);
  }

  if (clues.length < 4) {
    clues.push('Exactly one person per option — use each choice once.');
  }

  const orderedClues = shuffleArray(seed, 98, clues);

  return {
    data: {
      title: 'One-to-one match',
      rows,
      cols,
      clues: orderedClues,
    },
    solution,
  };
}

function generatePatternPuzzle(seed: string) {
  const variant = pickInt(seed, 80, 0, 4);
  let sequence: string[];
  let next: string;
  let ruleForHint: string;

  switch (variant) {
    case 0: {
      const start = pickInt(seed, 81, 1, 6);
      sequence = [0, 1, 2, 3, 4].map((i) => String(start + i));
      next = String(start + 5);
      ruleForHint = 'Natural counting with a fixed starting value.';
      break;
    }
    case 1: {
      const glyphs = ['◇', '◆'];
      const len = 5;
      sequence = Array.from({ length: len }, (_, i) => glyphs[i % 2]!);
      next = glyphs[len % 2]!;
      ruleForHint = 'Two symbols strictly alternate.';
      break;
    }
    case 2: {
      const base = pickInt(seed, 82, 2, 5);
      sequence = [0, 1, 2, 3, 4].map((i) => String(base + i * 3));
      next = String(base + 5 * 3);
      ruleForHint = 'Arithmetic progression on the numeric values.';
      break;
    }
    case 3: {
      const letters = ['A', 'C', 'E', 'G', 'I'];
      sequence = letters.slice(0, 5);
      next = 'K';
      ruleForHint = 'Every other letter of the alphabet (odd indices).';
      break;
    }
    default: {
      const cycle = ['Ⅰ', 'Ⅱ', 'Ⅲ'];
      sequence = [0, 1, 2, 3, 4].map((i) => cycle[i % 3]!);
      next = cycle[5 % 3]!;
      ruleForHint = 'A three-symbol loop repeating in order.';
      break;
    }
  }

  return {
    data: {
      title: 'Pattern pulse',
      sequence,
      rule: ruleForHint,
    },
    solution: next,
  };
}

type GateOp = 'AND' | 'OR' | 'XOR' | 'NAND' | 'NOR' | 'NOT';

export function evalBinaryGate(op: GateOp, a: number, b?: number): number {
  const x = a ? 1 : 0;
  const y = b !== undefined ? (b ? 1 : 0) : 0;
  switch (op) {
    case 'AND':
      return x & y;
    case 'OR':
      return x | y;
    case 'XOR':
      return x ^ y;
    case 'NAND':
      return (x & y) ? 0 : 1;
    case 'NOR':
      return (x | y) ? 0 : 1;
    case 'NOT':
      return x ? 0 : 1;
    default:
      return 0;
  }
}

function generateBinaryLogicPuzzle(seed: string) {
  const ops: GateOp[] = ['AND', 'OR', 'XOR', 'NAND', 'NOR', 'NOT'];
  const op = ops[pickInt(seed, 90, 0, ops.length - 1)]!;
  let a: number;
  let b: number | undefined;
  let answer: number;

  if (op === 'NOT') {
    a = pickInt(seed, 91, 0, 1);
    b = undefined;
    answer = evalBinaryGate('NOT', a);
  } else {
    a = pickInt(seed, 92, 0, 1);
    b = pickInt(seed, 93, 0, 1);
    answer = evalBinaryGate(op, a, b);
  }

  return {
    data: {
      title: 'Logic gate',
      a,
      b,
      op,
    },
    solution: answer,
  };
}
