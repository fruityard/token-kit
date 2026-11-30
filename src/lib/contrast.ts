/**
 * WCAG 2.2 contrast maths, so the library can check its own token pairs.
 * AA: 4.5:1 for body text, 3:1 for large text and UI parts (borders, focus rings).
 */
export type Level = 'AAA' | 'AA' | 'AA large / UI' | 'Fail';

const channel = (v: number): number => {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};

export function luminance(hex: string): number {
  const h = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) throw new Error(`Not a 6-digit hex colour: ${hex}`);
  const n = parseInt(h, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(fg: string, bg: string): number {
  const a = luminance(fg);
  const b = luminance(bg);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

export function level(ratio: number): Level {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA large / UI';
  return 'Fail';
}

/** Round down so 4.49 never displays as a passing 4.5 */
export const formatRatio = (r: number): string => `${(Math.floor(r * 10) / 10).toFixed(1)}:1`;
