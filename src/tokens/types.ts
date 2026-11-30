/**
 * The semantic token contract every brand must fill.
 * Components only ever read these names (as CSS variables), never a raw hex,
 * so a brand or mode switch is a token swap, not a component change.
 * The names mirror the Figma "Color" collections, so designers, developers
 * and coding agents read the same values.
 */
export type Mode = 'light' | 'dark';

export interface ColorTokens {
  /** Page background */
  bgGround: string;
  /** Cards and panels */
  surfaceCard: string;
  /** Chips, insets, hover fills */
  surfaceRaised: string;
  /** 1px lines and dividers */
  border: string;
  /** Headings and key text */
  textPrimary: string;
  /** Body copy and secondary text */
  textSecondary: string;
  /** Links and accent text */
  accent: string;
  /** Primary button fill */
  accentFill: string;
  /** Text on the primary button */
  onAccent: string;
  /** Highlight text (kickers, callouts) */
  highlightText: string;
  /** Highlight outlines */
  highlight: string;
  /** Keyboard focus ring */
  focus: string;
}

export interface Brand {
  id: BrandId;
  name: string;
  /** Where the values come from, shown in the demo */
  source: string;
  radius: { card: number; control: number };
  controlHeight: number;
  colors: Record<Mode, ColorTokens>;
}

export type BrandId = 'tonymarrom' | 'fruityard';

/** CSS custom property name for a token, e.g. textPrimary -> --tk-text-primary */
export const cssVar = (token: keyof ColorTokens): string =>
  `--tk-${token.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())}`;
