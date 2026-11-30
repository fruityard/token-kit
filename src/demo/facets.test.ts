import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyFacets, emptySelection, selectedCount, toggleValue, type Facet, type Selection } from './facets.ts';
import { cases, roles, stages, type Case } from './cases.ts';

/** The same two filters the work map uses (useFilter holds the selection; this is all its logic). */
const facets = {
  role: { options: roles, values: (c: Case) => c.roles },
  stage: { options: stages, values: (c: Case) => c.stages },
} satisfies Record<string, Facet<Case, string>>;

type Sel = Selection<typeof facets>;
const none: Sel = emptySelection<Case, typeof facets>(facets);
const ids = (sel: Sel) => applyFacets(cases, facets, sel).visible.map((c) => c.id);
/** Every count must equal what that option would show if clicked on its own within its facet */
const shownIfClicked = (sel: Sel, key: 'role' | 'stage', value: string) =>
  applyFacets(cases, facets, { ...sel, [key]: new Set([value]) }).visible.length;

test('nothing selected: everything shows, counts are totals', () => {
  const { visible, counts } = applyFacets(cases, facets, none);
  assert.equal(visible.length, cases.length);
  assert.equal(counts.role.get('Product'), cases.filter((c) => c.roles.includes('Product')).length);
  assert.equal(counts.stage.get('Deliver'), cases.filter((c) => c.stages.includes('Deliver')).length);
});

test('within a facet, selections are OR', () => {
  const sel = toggleValue(toggleValue(none, 'role', 'Product'), 'role', 'Research');
  const expected = cases.filter((c) => c.roles.includes('Product') || c.roles.includes('Research')).map((c) => c.id);
  assert.deepEqual(ids(sel), expected);
});

test('across facets, selections are AND', () => {
  const sel = toggleValue(toggleValue(none, 'role', 'Product'), 'stage', 'Deliver');
  const expected = cases.filter((c) => c.roles.includes('Product') && c.stages.includes('Deliver')).map((c) => c.id);
  assert.deepEqual(ids(sel), expected);
  assert.ok(expected.length > 0 && expected.length < cases.length, 'fixture should narrow, not empty');
});

test('role counts reflect the selected stage (the bug this fixes)', () => {
  const sel = toggleValue(none, 'stage', 'Deliver');
  const { counts } = applyFacets(cases, facets, sel);
  for (const r of roles) {
    assert.equal(counts.role.get(r), shownIfClicked(sel, 'role', r), `role ${r}`);
  }
  // concretely: no Research case is in Deliver, so Research must read 0, not its total of 2
  assert.equal(counts.role.get('Research'), 0);
});

test('stage counts reflect the selected role', () => {
  const sel = toggleValue(none, 'role', 'Product');
  const { counts } = applyFacets(cases, facets, sel);
  for (const s of stages) {
    assert.equal(counts.stage.get(s), shownIfClicked(sel, 'stage', s), `stage ${s}`);
  }
});

test("a facet's own selection does not change its own counts", () => {
  const sel = toggleValue(none, 'role', 'Product');
  assert.deepEqual(applyFacets(cases, facets, sel).counts.role, applyFacets(cases, facets, none).counts.role);
});

test('toggle adds then removes, without mutating the previous selection', () => {
  const on = toggleValue(none, 'role', 'Product');
  assert.equal(none.role.size, 0);
  assert.ok(on.role.has('Product'));
  const off = toggleValue(on, 'role', 'Product');
  assert.ok(on.role.has('Product'));
  assert.equal(off.role.size, 0);
});

test('clear (an empty selection) shows everything again', () => {
  const busy = toggleValue(toggleValue(none, 'role', 'Product'), 'stage', 'Deliver');
  assert.equal(selectedCount(busy), 2);
  const cleared = emptySelection<Case, typeof facets>(facets);
  assert.equal(selectedCount(cleared), 0);
  assert.equal(ids(cleared).length, cases.length);
});
