import assert from 'node:assert/strict';
import { test } from 'node:test';
import { delhi } from '../src/data/delhi.ts';
import { countLineChanges } from '../src/domain/lineChanges.ts';
import { findRoute } from '../src/domain/route.ts';

const route = (from: string, to: string) => {
  const found = findRoute(delhi, from, to);
  assert.ok(found);
  return found;
};

test('has 29 Red Line and 37 Yellow Line stations', () => {
  assert.deepEqual(delhi.lines.map((l) => l.stationIds.length), [29, 37]);
  assert.equal(delhi.stations.length, 65);
});

test('every line uses known stations and every station is on a line', () => {
  const ids = new Set(delhi.stations.map((s) => s.id));
  const used = new Set(delhi.lines.flatMap((l) => l.stationIds));
  assert.equal(ids.size, delhi.stations.length);
  assert.deepEqual([...used].sort(), [...ids].sort());
});

test('returns null for an unknown station', () => {
  assert.equal(findRoute(delhi, 'rithala', 'nowhere'), null);
});

test('changes once at Kashmere Gate between lines', () => {
  const path = route('shahdara', 'rajiv-chowk');
  assert.deepEqual(path, [
    'shahdara', 'welcome', 'seelampur', 'shastri-park', 'kashmere-gate',
    'chandni-chowk', 'chawri-bazar', 'new-delhi', 'rajiv-chowk',
  ]);
  assert.equal(countLineChanges(delhi, path), 1);
});

test('needs no change when staying on one line', () => {
  assert.equal(countLineChanges(delhi, route('rithala', 'shahdara')), 0);
  assert.equal(countLineChanges(delhi, ['rithala']), 0);
});
