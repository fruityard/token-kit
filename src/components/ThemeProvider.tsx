import { createContext, useContext, useMemo, type CSSProperties, type ReactNode } from 'react';
import { brands } from '../tokens/brands.ts';
import { cssVar, type Brand, type BrandId, type ColorTokens, type Mode } from '../tokens/types.ts';
import { baseCss } from './styles.ts';

interface ThemeValue {
  brand: Brand;
  mode: Mode;
  colors: ColorTokens;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export function useTheme(): ThemeValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside <ThemeProvider>');
  return value;
}

/** Turns a brand + mode into CSS custom properties on one wrapper element. */
export function tokensToStyle(brand: Brand, mode: Mode): CSSProperties {
  const style: Record<string, string> = {};
  const colors = brand.colors[mode];
  (Object.keys(colors) as (keyof ColorTokens)[]).forEach((key) => {
    style[cssVar(key)] = colors[key];
  });
  style['--tk-radius-card'] = `${brand.radius.card}px`;
  style['--tk-radius-control'] = `${brand.radius.control}px`;
  style['--tk-control-height'] = `${brand.controlHeight}px`;
  style.colorScheme = mode;
  return style as CSSProperties;
}

interface ThemeProviderProps {
  brand: BrandId;
  mode: Mode;
  children: ReactNode;
  className?: string;
}

export function ThemeProvider({ brand: brandId, mode, children, className }: ThemeProviderProps) {
  const brand = brands[brandId];
  const value = useMemo<ThemeValue>(
    () => ({ brand, mode, colors: brand.colors[mode] }),
    [brand, mode],
  );
  return (
    <ThemeContext.Provider value={value}>
      <style>{baseCss}</style>
      <div
        className={['tk-root', className].filter(Boolean).join(' ')}
        data-brand={brand.id}
        data-mode={mode}
        style={tokensToStyle(brand, mode)}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
