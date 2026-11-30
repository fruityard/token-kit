# token-kit

One React + TypeScript component library that renders two design systems, **tonymarrom.com** and **Fruityard**, in light and dark, from semantic tokens exported from their Figma files.

Switching brand or mode swaps the tokens, not the components.

**Live demo:** https://token-kit.vercel.app

## What's in it

| Path | What it does |
|---|---|
| `src/tokens/types.ts` | The `ColorTokens` contract every brand must fill (12 semantic tokens), plus `cssVar()` to name them as CSS variables (`textPrimary` → `--tk-text-primary`). |
| `src/tokens/brands.ts` | The two brands. tonymarrom.com from the live `theme.css`; Fruityard from the Figma "Color" collection (Dark and Light modes), including the three light-mode AA fixes. |
| `src/components/` | `ThemeProvider`, `Button` (renders `<a>` or `<button>`), `Chip` (toggle with `aria-pressed`), `Tag`, `Card` (default, highlight, private), `SegmentedControl` (generic, typed radio group with arrow-key support). Components read only `--tk-*` variables. |
| `src/lib/contrast.ts` | WCAG 2.2 contrast maths. |
| `src/lib/pairs.ts` | The token pairs the components actually render, with the ratio each needs (4.5:1 text, 3:1 UI). |
| `src/lib/contrast.test.ts` | Fails `npm test` if any pair in any brand or mode drops below AA. |
| `src/demo/facets.ts` | Faceted filtering with no React in it: OR within a filter, AND across filters, and each filter's counts reflect the other filters' selections. Typed per facet, so `toggle('role', 'Deliver')` doesn't compile. |
| `src/demo/facets.test.ts` | Tests for the filtering, including that every count equals what clicking that option would show. |
| `src/demo/` | The demo page: component gallery, a work map built only from the components (`useFilter` hook over `facets.ts`), a live contrast table, and the token values in use. |

## Decisions

- **Tokens, not themes in components.** A brand is data. Adding a third brand means filling `ColorTokens` once; TypeScript refuses a brand with a missing token.
- **CSS variables at one wrapper.** `ThemeProvider` writes the variables on one element, so switching brand doesn't re-render components differently, and nested providers can theme part of a page.
- **Accessibility in the system.** Focus rings use a token, the segmented control follows the ARIA radio-group pattern, tags always say what they are in words, motion respects `prefers-reduced-motion`, and contrast is tested in CI rather than checked by eye.
- **A bug the demo caught:** a link styled as a button took the global link colour, so the primary button's label vanished on the hero. Button rules are now scoped under `.tk-root`.

## Run it

```bash
npm install
npm run dev        # demo at localhost:5173
npm test           # contrast and filter tests (Node 22+)
npm run typecheck  # library and demo (DOM types) + tests (Node types), separate configs
npm run build      # type-check, then build
```

Built by Courtney Brown · [tonymarrom.com](https://tonymarrom.com)
