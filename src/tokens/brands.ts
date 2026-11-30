import type { Brand, BrandId } from './types.ts';

/**
 * tonymarrom.com: v2 "Direction A", black, white and grey only.
 * Values from the live theme.css (--th-*), matching the 28 semantic
 * tokens in the site's Figma design system.
 */
const tonymarrom: Brand = {
  id: 'tonymarrom',
  name: 'tonymarrom.com',
  source: 'theme.css (--th-*) and the site\'s Figma variables',
  radius: { card: 20, control: 999 },
  controlHeight: 44,
  colors: {
    light: {
      bgGround: '#FFFFFF',
      surfaceCard: '#FFFFFF',
      surfaceRaised: '#F5F5F5',
      border: '#E6E6E6',
      textPrimary: '#0A0A0A',
      textSecondary: '#3A3A3A',
      accent: '#0A0A0A',
      accentFill: '#0A0A0A',
      onAccent: '#FFFFFF',
      highlightText: '#6B6B6B',
      highlight: '#CFCFCF',
      focus: '#C2185B',
    },
    dark: {
      bgGround: '#121110',
      surfaceCard: '#1C1A18',
      surfaceRaised: '#2A2623',
      border: '#2A2623',
      textPrimary: '#F1ECE6',
      textSecondary: '#CFC7C0',
      accent: '#F1ECE6',
      accentFill: '#F1ECE6',
      onAccent: '#121110',
      highlightText: '#A8A09A',
      highlight: '#3D3834',
      focus: '#F06A97',
    },
  },
};

/**
 * Fruityard v5: solid ground, flat cards, one teal accent, lemon highlights.
 * Values exported from the Figma "Color" collection (Dark and Light modes),
 * including the three light-mode AA fixes the design system caught.
 */
const fruityard: Brand = {
  id: 'fruityard',
  name: 'Fruityard',
  source: 'Figma "Color" collection, Dark and Light modes',
  radius: { card: 24, control: 999 },
  controlHeight: 48,
  colors: {
    dark: {
      bgGround: '#0B1514',
      surfaceCard: '#14211F',
      surfaceRaised: '#1B2B28',
      border: '#22332F',
      textPrimary: '#F6F4EE',
      textSecondary: '#B9C9C2',
      accent: '#5FC9C1',
      accentFill: '#5FC9C1',
      onAccent: '#0B1514',
      highlightText: '#F2C94C',
      highlight: '#F2C94C',
      focus: '#5FC9C1',
    },
    light: {
      bgGround: '#F6F4EE',
      surfaceCard: '#FFFFFF',
      surfaceRaised: '#EEEBE3',
      border: '#E3E0D6',
      textPrimary: '#121A19',
      textSecondary: '#5E625F',
      accent: '#187470',
      accentFill: '#187470',
      onAccent: '#FFFFFF',
      highlightText: '#8C6A00',
      highlight: '#A57D00',
      focus: '#187470',
    },
  },
};

export const brands: Record<BrandId, Brand> = { tonymarrom, fruityard };
