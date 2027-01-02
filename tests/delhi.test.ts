import { delhi } from '../src/data/delhi';
import { countLineChanges } from '../src/domain/lineChanges';
import { findRoute } from '../src/domain/route';

const route = (from: string, to: string) => {
  const found = findRoute(delhi, from, to);
  if (!found) throw new Error(`No route from ${from} to ${to}`);
  return found;
};

test('has the expected number of stations on each line', () => {
  expect(delhi.lines.map((l) => [l.id, l.stationIds.length])).toEqual([
    ['red', 29],
    ['yellow', 37],
    ['blue', 50],
    ['blue-vaishali', 41],
    ['violet', 34],
  ]);
  expect(delhi.stations.length).toBe(152);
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

test('Blue Line meets the Yellow Line only at Rajiv Chowk', () => {
  const on = (id: string) => delhi.lines.find((l) => l.id === id)?.stationIds ?? [];
  expect(on('blue').filter((id) => on('yellow').includes(id))).toEqual(['rajiv-chowk']);
  expect(on('blue').filter((id) => on('red').includes(id))).toEqual([]);
});

test('goes from the Red Line to Vaishali with two changes', () => {
  const path = route('shahdara', 'vaishali');
  expect(path).toContain('kashmere-gate');
  expect(path).toContain('mandi-house');
  expect(path.length - 1).toBe(19);
  expect(countLineChanges(delhi, path)).toBe(2);
});

test('Vaishali trains run through Yamuna Bank without a change', () => {
  expect(countLineChanges(delhi, route('vaishali', 'rajiv-chowk'))).toBe(0);
});

test('crossing between the two Blue Line branches changes at Yamuna Bank', () => {
  const path = route('laxmi-nagar', 'akshardham');
  expect(path).toEqual(['laxmi-nagar', 'yamuna-bank', 'akshardham']);
  expect(countLineChanges(delhi, path)).toBe(1);
});

test('Violet Line shares stations with the other lines only at its interchanges', () => {
  const on = (id: string) => delhi.lines.find((l) => l.id === id)?.stationIds ?? [];
  const shared = (id: string) => on('violet').filter((s) => on(id).includes(s));
  expect(shared('red')).toEqual(['kashmere-gate']);
  expect(shared('yellow')).toEqual(['kashmere-gate', 'central-secretariat']);
  expect(shared('blue')).toEqual(['mandi-house']);
  expect(shared('blue-vaishali')).toEqual(['mandi-house']);
});

test('goes from the Blue Line to the Violet Line with one change at Mandi House', () => {
  const path = route('indraprastha', 'khan-market');
  expect(path).toEqual([
    'indraprastha',
    'supreme-court',
    'mandi-house',
    'janpath',
    'central-secretariat',
    'khan-market',
  ]);
  expect(countLineChanges(delhi, path)).toBe(1);
});

test('stays on the Violet Line from Mandi House to its last station', () => {
  const path = route('mandi-house', 'raja-nahar-singh-ballabhgarh');
  expect(path.length - 1).toBe(28);
  expect(countLineChanges(delhi, path)).toBe(0);
});
