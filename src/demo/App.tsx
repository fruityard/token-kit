import { useState, type ReactNode } from 'react';
import { Button, Card, Chip, SegmentedControl, Tag, ThemeProvider, useTheme, type Option } from '../components/index.ts';
import { cssVar, type BrandId, type ColorTokens, type Mode } from '../tokens/types.ts';
import { cases, roles, stages, type Case } from './cases.ts';
import type { Facet } from './facets.ts';
import { useFilter } from './useFilter.ts';
import { ContrastTable } from './ContrastTable.tsx';
import { demoCss } from './demo.css.ts';

const brandOptions: readonly Option<BrandId>[] = [
  { value: 'tonymarrom', label: 'tonymarrom.com' },
  { value: 'fruityard', label: 'Fruityard' },
];
const modeOptions: readonly Option<Mode>[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const prefersDark = typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;

export function App() {
  const [brand, setBrand] = useState<BrandId>('tonymarrom');
  const [mode, setMode] = useState<Mode>(prefersDark ? 'dark' : 'light');
  return (
    <ThemeProvider brand={brand} mode={mode}>
      <style>{demoCss}</style>
      <div className="demo">
        <header className="demo-bar">
          <span className="tk-kicker">token-kit</span>
          <div className="demo-switches">
            <SegmentedControl label="Brand" options={brandOptions} value={brand} onChange={setBrand} />
            <SegmentedControl label="Colour mode" options={modeOptions} value={mode} onChange={setMode} />
          </div>
        </header>

        <section className="demo-hero">
          <h1>One component library, two brands.</h1>
          <p className="demo-lede">
            The same React components render tonymarrom.com and Fruityard, in light and dark. Each brand is a set of
            semantic tokens exported from its Figma design system; switching brand or mode swaps the tokens, not the
            components.
          </p>
          <div className="demo-row">
            <Button href="https://tonymarrom.com">See the portfolio</Button>
            <Button variant="secondary" href="#how">How it works</Button>
          </div>
        </section>

        <Section kicker="01 · Components" title="The common parts">
          <Gallery />
        </Section>

        <Section kicker="02 · In use" title="A work map, built only from those parts">
          <WorkMap />
        </Section>

        <Section kicker="03 · Accessibility" title="Every pair checked, in every brand and mode">
          <ContrastTable />
        </Section>

        <Section id="how" kicker="04 · How it works" title="Tokens in, CSS variables out">
          <HowItWorks />
        </Section>

        <footer className="demo-foot">
          Built by Courtney Brown · React + TypeScript · <a href="https://tonymarrom.com">tonymarrom.com</a>
        </footer>
      </div>
    </ThemeProvider>
  );
}

function Section({ id, kicker, title, children }: { id?: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <section className="demo-section" id={id} aria-labelledby={`${id ?? kicker}-h`}>
      <span className="tk-kicker">{kicker}</span>
      <h2 id={`${id ?? kicker}-h`}>{title}</h2>
      {children}
    </section>
  );
}

function Gallery() {
  const [pressed, setPressed] = useState(true);
  return (
    <div className="demo-grid">
      <Card kicker="Button" title="Primary, secondary, ghost" as="h3">
        <div className="demo-row">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost →</Button>
          <Button size="sm">Small</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Card>
      <Card kicker="Chip and Tag" title="Filters and labels" as="h3">
        <div className="demo-row">
          <Chip selected={pressed} onToggle={() => setPressed((p) => !p)} count={4}>
            Toggle me
          </Chip>
          <Chip>Static chip</Chip>
          <Tag>Draft</Tag>
          <Tag tone="highlight">New</Tag>
        </div>
      </Card>
      <Card kicker="Card" title="Default, highlight and private" variant="highlight" as="h3" footer={<Tag tone="highlight">Highlight</Tag>}>
        Cards take a kicker, a title at the right heading level, a body and a footer.
      </Card>
      <Card kicker="Private · on request" title="Work shown in interviews" variant="private" as="h3">
        The dashed variant marks work that isn't public, without naming it.
      </Card>
    </div>
  );
}

/** The work map's two filters. Module-level, so the hook gets a stable object. */
const workMapFacets = {
  role: { options: roles, values: (c: Case) => c.roles },
  stage: { options: stages, values: (c: Case) => c.stages },
} satisfies Record<string, Facet<Case, string>>;

function WorkMap() {
  const filter = useFilter(cases, workMapFacets);
  const shown = filter.visible;
  return (
    <div>
      <div className="demo-filters">
        <fieldset>
          <legend>By role</legend>
          <div className="demo-row">
            {roles.map((r) => (
              <Chip key={r} selected={filter.selected.role.has(r)} onToggle={() => filter.toggle('role', r)} count={filter.counts.role.get(r)}>
                {r}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>By stage</legend>
          <div className="demo-row">
            {stages.map((s) => (
              <Chip key={s} selected={filter.selected.stage.has(s)} onToggle={() => filter.toggle('stage', s)} count={filter.counts.stage.get(s)}>
                {s}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>
      <p className="demo-note" role="status" aria-live="polite">
        Showing {shown.length} of {cases.length} cases
        {filter.active > 0 && (
          <>
            {' · '}
            <Button
              variant="ghost"
              size="sm"
              onClick={filter.clear}
            >
              Clear filters
            </Button>
          </>
        )}
      </p>
      <div className="demo-grid demo-grid--cases">
        {shown.map((c) => (
          <Card
            key={c.id}
            kicker={c.private ? 'Private · full case on request' : `Case ${c.id} · ${c.when}`}
            title={c.title}
            variant={c.private ? 'private' : 'default'}
            footer={c.stages.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          >
            {c.line}
          </Card>
        ))}
      </div>
    </div>
  );
}

function HowItWorks() {
  const { brand, mode, colors } = useTheme();
  const keys = Object.keys(colors) as (keyof ColorTokens)[];
  return (
    <div className="demo-grid">
      <Card kicker="1 · Figma" title="Semantic tokens per brand" as="h3">
        Each brand fills the same typed contract (<code>ColorTokens</code>), so a brand that forgets a token fails the
        build. Source for {brand.name}: {brand.source}.
      </Card>
      <Card kicker="2 · ThemeProvider" title="Tokens become CSS variables" as="h3">
        One wrapper sets <code>--tk-*</code> variables for the chosen brand and mode. Components read only variables, so
        nothing re-renders differently per brand.
      </Card>
      <Card kicker={`3 · Live values · ${mode}`} title="What the components read right now" as="h3">
        <ul className="demo-tokens">
          {keys.map((k) => (
            <li key={k}>
              <span className="demo-dot" style={{ background: colors[k] }} aria-hidden="true" />
              <code>{cssVar(k)}</code> <span className="mono">{colors[k]}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
