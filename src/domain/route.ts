import type { City } from './types.ts';

/** Fewest-stops route between two stations, or null if they are not connected. */
export function findRoute(city: City, fromId: string, toId: string): string[] | null {
  const neighbours = new Map<string, string[]>(city.stations.map((s) => [s.id, []]));
  if (!neighbours.has(fromId) || !neighbours.has(toId)) return null;

  for (const line of city.lines) {
    for (let i = 1; i < line.stationIds.length; i++) {
      const a = line.stationIds[i - 1];
      const b = line.stationIds[i];
      neighbours.get(a)?.push(b);
      neighbours.get(b)?.push(a);
    }
  }

  const cameFrom = new Map<string, string | null>([[fromId, null]]);
  const queue = [fromId];
  for (let head = 0; head < queue.length; head++) {
    const current = queue[head];
    if (current === toId) break;
    for (const next of neighbours.get(current) ?? []) {
      if (cameFrom.has(next)) continue;
      cameFrom.set(next, current);
      queue.push(next);
    }
  }
  if (!cameFrom.has(toId)) return null;

  const path: string[] = [];
  for (let at: string | null = toId; at !== null; at = cameFrom.get(at) ?? null) path.push(at);
  return path.reverse();
}
