/**
 * Faceted filtering, kept free of React so it can be tested in Node.
 *
 * - Within a facet, selections are OR: Product + Research shows items in either role.
 * - Across facets, selections are AND: Product + Deliver shows Product items that are also Deliver.
 * - A facet's counts reflect every OTHER facet's selection, so each count is what that
 *   option would show if clicked now (with nothing else in its own facet selected).
 */
export interface Facet<Item, Value extends string> {
  options: readonly Value[];
  values: (item: Item) => readonly Value[];
}

/** The value type of a facet, e.g. Facet<Case, Role> -> Role */
export type FacetValue<F> = F extends Facet<infer _Item, infer V> ? V : never;

export type Facets<Item> = Record<string, Facet<Item, string>>;
export type Selection<Fs> = { readonly [K in keyof Fs]: ReadonlySet<FacetValue<Fs[K]>> };
export type Counts<Fs> = { readonly [K in keyof Fs]: ReadonlyMap<FacetValue<Fs[K]>, number> };

const keysOf = <Fs extends object>(facets: Fs) => Object.keys(facets) as (keyof Fs & string)[];

/** Nothing selected in any facet */
export function emptySelection<Item, Fs extends Facets<Item>>(facets: Fs): Selection<Fs> {
  const out: Partial<Record<keyof Fs, ReadonlySet<string>>> = {};
  for (const k of keysOf(facets)) out[k] = new Set<string>();
  return out as Selection<Fs>;
}

/** Adds or removes one value in one facet; returns a new selection (state stays immutable). */
export function toggleValue<Fs, K extends keyof Fs>(selection: Selection<Fs>, key: K, value: FacetValue<Fs[K]>): Selection<Fs> {
  const next = new Set(selection[key]);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return { ...selection, [key]: next };
}

/** How many values are selected across all facets */
export const selectedCount = <Fs extends object>(selection: Selection<Fs>): number =>
  keysOf(selection).reduce((n, k) => n + selection[k].size, 0);

export function applyFacets<Item, Fs extends Facets<Item>>(
  items: readonly Item[],
  facets: Fs,
  selection: Selection<Fs>,
): { visible: Item[]; counts: Counts<Fs> } {
  // Entries, not facets[key]: each facet comes with its key, so nothing is possibly undefined.
  const entries = Object.entries(facets) as [keyof Fs & string, Facet<Item, string>][];
  const matches = (item: Item, key: keyof Fs & string, facet: Facet<Item, string>): boolean => {
    const chosen: ReadonlySet<string> = selection[key];
    return chosen.size === 0 || facet.values(item).some((v) => chosen.has(v));
  };
  /** passes every facet, optionally ignoring one */
  const passes = (item: Item, ignore?: keyof Fs) => entries.every(([k, f]) => k === ignore || matches(item, k, f));

  const visible = items.filter((item) => passes(item));
  const counts: Partial<Record<keyof Fs, ReadonlyMap<string, number>>> = {};
  for (const [k, facet] of entries) {
    const base = items.filter((item) => passes(item, k));
    counts[k] = new Map(facet.options.map((o) => [o, base.filter((item) => facet.values(item).includes(o)).length]));
  }
  return { visible, counts: counts as Counts<Fs> };
}
