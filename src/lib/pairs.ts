import type { ColorTokens } from '../tokens/types.ts';

export interface Pair {
  label: string;
  fg: keyof ColorTokens;
  bg: keyof ColorTokens;
  /** 4.5 for text, 3 for UI parts */
  min: number;
}

/** The pairs the components actually render, checked in every brand and mode. */
export const textPairs: Pair[] = [
  { label: 'Primary text on page', fg: 'textPrimary', bg: 'bgGround', min: 4.5 },
  { label: 'Body text on card', fg: 'textSecondary', bg: 'surfaceCard', min: 4.5 },
  { label: 'Body text on chip', fg: 'textSecondary', bg: 'surfaceRaised', min: 4.5 },
  { label: 'Button label on button', fg: 'onAccent', bg: 'accentFill', min: 4.5 },
  { label: 'Accent link on page', fg: 'accent', bg: 'bgGround', min: 4.5 },
  { label: 'Kicker on card', fg: 'highlightText', bg: 'surfaceCard', min: 4.5 },
  { label: 'Focus ring on page', fg: 'focus', bg: 'bgGround', min: 3 },
];
