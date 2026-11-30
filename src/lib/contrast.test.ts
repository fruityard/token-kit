import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contrastRatio, level } from './contrast.ts';
import { brands } from '../tokens/brands.ts';
import { textPairs } from './pairs.ts';

test('black on white is 21:1', () => {
  assert.equal(Math.round(contrastRatio('#000000', '#FFFFFF')), 21);
});

test('levels', () => {
  assert.equal(level(7.2), 'AAA');
  assert.equal(level(4.6), 'AA');
  assert.equal(level(3.1), 'AA large / UI');
  assert.equal(level(2.4), 'Fail');
});

test('every text pair in every brand and mode passes AA', () => {
  for (const brand of Object.values(brands)) {
    for (const mode of ['light', 'dark'] as const) {
      for (const pair of textPairs) {
        const c = brand.colors[mode];
        const r = contrastRatio(c[pair.fg], c[pair.bg]);
        assert.ok(r >= pair.min, `${brand.id} ${mode} ${pair.label}: ${r.toFixed(2)} < ${pair.min}`);
      }
    }
  }
});
