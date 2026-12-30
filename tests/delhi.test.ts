import { delhi } from '../src/data/delhi';
import { countLineChanges } from '../src/domain/lineChanges';
import { findRoute } from '../src/domain/route';

const route = (from: string, to: string) => {
  const found = findRoute(delhi, from, to);
  if (!found) throw new Error(`No route from ${from} to ${to}`);
  return found;
};

test('has 29 Red Line and 37 Yellow Line stations', () => {
  expect(delhi.lines.map((l) => l.stationIds.length)).toEqual([29, 37]);
  expect(delhi.stations.length).toBe(65);
});

test('every line uses known stations and every station is on a line', () => {
  const ids = new Set(delhi.stations.map((s) => s.id));
  const used = new Set(delhi.lines.flatMap((l) => l.stationIds));
  expect(ids.size).toBe(delhi.stations.length);
  expect([...used].sort()).toEqual([...ids].sort());
});

test('returns null for an unknown station', () => {
  expect(findRoute(delhi, 'rithala', 'nowhere')).toBe(null);
});

test('changes once at Kashmere Gate between lines', () => {
  const path = route('shahdara', 'rajiv-chowk');
  expect(path).toEqual([
    'shahdara',
    'welcome',
    'seelampur',
    'shastri-park',
    'kashmere-gate',
    'chandni-chowk',
    'chawri-bazar',
    'new-delhi',
    'rajiv-chowk',
  ]);
  expect(countLineChanges(delhi, path)).toBe(1);
});

test('needs no change when staying on one line', () => {
  expect(countLineChanges(delhi, route('rithala', 'shahdara'))).toBe(0);
  expect(countLineChanges(delhi, ['rithala'])).toBe(0);
});
