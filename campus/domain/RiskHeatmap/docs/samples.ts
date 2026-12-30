import type { RiskHeatmapStudent } from '../RiskHeatmap';

/* Sample classes, square for square as drawn in the PDF. H high, M medium, L low. */
const SCORE: Record<string, number> = { H: 88, M: 44, L: 12 };

/** A row of squares: a letter at each column given, low everywhere else. */
export const line = (marks: Record<number, 'H' | 'M'>, length = 17) =>
  Array.from({ length }, (_, i) => marks[i] ?? 'L').join('');

export const students = (rows: string[], names: Record<number, string> = {}): RiskHeatmapStudent[] =>
  rows.join('').split('').map((level, i) => ({ id: `s${i}`, name: names[i] ?? `Student ${i + 1}`, risk: SCORE[level] ?? 0 }));

export const TOP = 'HHHHHMMMLLLLLLLLL';
const SECOND = line({ 0: 'M', 2: 'H' });

export const cohort = students(
  [
    TOP,
    SECOND,
    line({ 0: 'M', 2: 'M', 12: 'H' }),
    line({ 0: 'M', 2: 'M', 14: 'H' }),
    line({ 0: 'M', 2: 'M', 5: 'H' }),
    line({ 0: 'M', 2: 'M', 7: 'H', 15: 'H' }),
    line({ 0: 'M', 15: 'M' }),
    line({ 0: 'H', 15: 'M' }),
    line({ 0: 'M', 10: 'H', 15: 'M' }),
    line({ 0: 'M', 12: 'H', 15: 'M' }),
    line({ 0: 'M', 3: 'H' }, 6),
  ],
  { 0: 'Achintya Mishra' },
);

/** Three rows, for the tooltip drawings. */
export const three = (names: Record<number, string>) => students([TOP, SECOND, line({ 0: 'M', 2: 'M', 12: 'H' })], names);
export const five = students([TOP, SECOND, line({ 0: 'M', 2: 'M', 12: 'H' }), line({ 0: 'M', 2: 'M', 14: 'H' }), line({ 0: 'M', 2: 'M', 5: 'H' })]);
export const two = students([TOP, SECOND]);
export const shrunk = students([
  line({ 0: 'H', 1: 'H', 2: 'H', 3: 'H', 4: 'H', 5: 'M', 6: 'M', 7: 'M', 17: 'M', 19: 'H' }, 30),
  line({ 4: 'M', 6: 'M', 16: 'H', 21: 'M', 23: 'M' }, 30),
  line({ 5: 'H', 8: 'M', 10: 'M', 13: 'H', 25: 'M', 27: 'M' }, 30),
  line({ 2: 'H', 10: 'H' }, 12),
]);
