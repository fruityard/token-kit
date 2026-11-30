import { useCallback, useMemo, useState } from 'react';
import { applyFacets, emptySelection, selectedCount, toggleValue, type FacetValue, type Facets, type Selection } from './facets.ts';

/**
 * Multi-facet filtering for a list (the work map's role and stage chips).
 * All the logic lives in facets.ts (tested in facets.test.ts); this hook only holds the selection.
 * Pass `facets` as a stable object (module-level or memoised).
 */
export function useFilter<Item, Fs extends Facets<Item>>(items: readonly Item[], facets: Fs) {
  const [selected, setSelected] = useState<Selection<Fs>>(() => emptySelection<Item, Fs>(facets));

  const toggle = useCallback(<K extends keyof Fs>(key: K, value: FacetValue<Fs[K]>) => {
    setSelected((prev) => toggleValue(prev, key, value));
  }, []);
  const clear = useCallback(() => setSelected(emptySelection<Item, Fs>(facets)), [facets]);

  const { visible, counts } = useMemo(() => applyFacets(items, facets, selected), [items, facets, selected]);

  return { selected, toggle, clear, visible, counts, active: selectedCount(selected) };
}
