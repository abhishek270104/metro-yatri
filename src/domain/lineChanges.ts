import type { City } from './types.ts';

/** Fewest line changes needed to ride a route returned by findRoute. */
export function countLineChanges(city: City, route: string[]): number {
  let changes = 0;
  let usable: string[] | null = null;

  for (let i = 1; i < route.length; i++) {
    const serving = city.lines
      .filter((line) =>
        line.stationIds.some(
          (id, at) =>
            (id === route[i - 1] && line.stationIds[at + 1] === route[i]) ||
            (id === route[i] && line.stationIds[at + 1] === route[i - 1]),
        ),
      )
      .map((line) => line.id);
    const staying: string[] = usable ? usable.filter((id) => serving.includes(id)) : serving;
    if (usable && staying.length === 0) changes++;
    usable = staying.length > 0 ? staying : serving;
  }
  return changes;
}
