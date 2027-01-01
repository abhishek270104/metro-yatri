import { useState } from 'react';
import { Pressable, SectionList, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { delhi } from './src/data/delhi';
import { countLineChanges } from './src/domain/lineChanges';
import { findRoute } from './src/domain/route';

type Selection = { from: string | null; to: string | null };

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function describeTrip(route: string[]) {
  const changes = countLineChanges(delhi, route);
  return `${plural(route.length - 1, 'stop')} · ${
    changes > 0 ? plural(changes, 'change') : 'no changes'
  }`;
}

const names = new Map(delhi.stations.map((s) => [s.id, s.name]));
// A branch lists only its own stretch, since the shared stations already appear on the main line.
const sections = delhi.lines.map((line) => ({
  line,
  data: line.branchesAt
    ? line.stationIds.slice(line.stationIds.indexOf(line.branchesAt))
    : line.stationIds,
}));

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <TripPlanner />
    </SafeAreaProvider>
  );
}

function TripPlanner() {
  const insets = useSafeAreaInsets();
  const [{ from, to }, setSelection] = useState<Selection>({ from: null, to: null });
  const route = from && to ? findRoute(delhi, from, to) : null;
  const onRoute = new Set(route ?? []);

  // First tap picks the start, second the destination, third starts over.
  const pick = (id: string) =>
    setSelection((s) =>
      s.from && !s.to && s.from !== id ? { from: s.from, to: id } : { from: id, to: null },
    );

  const heading = !from
    ? 'Pick your starting station'
    : !to
    ? `From ${names.get(from)}. Now pick your destination`
    : `${names.get(from)} to ${names.get(to)}`;

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 16 }]}>
      <Text style={styles.city}>Delhi Metro</Text>
      <Text style={styles.heading}>{heading}</Text>
      {route && <Text style={styles.trip}>{describeTrip(route)}</Text>}
      <SectionList
        sections={sections}
        keyExtractor={(id, index) => `${id}-${index}`}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 16 }]}
        renderSectionHeader={({ section }) => (
          <Text style={[styles.line, { borderLeftColor: section.line.color }]}>
            {section.line.name}
          </Text>
        )}
        renderItem={({ item: id, section }) => {
          const isEnd = id === from || id === to;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: isEnd }}
              onPress={() => pick(id)}
              style={styles.row}
            >
              <View
                style={[
                  styles.dot,
                  (isEnd || onRoute.has(id)) && { borderColor: section.line.color },
                ]}
              />
              <Text style={[styles.station, isEnd && styles.stationEnd]}>{names.get(id)}</Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  city: { fontSize: 16, color: '#555', paddingHorizontal: 24, paddingBottom: 4 },
  heading: { fontSize: 22, fontWeight: '700', paddingHorizontal: 24 },
  trip: { fontSize: 16, color: '#555', paddingHorizontal: 24, paddingTop: 4 },
  list: { paddingHorizontal: 24, paddingTop: 16 },
  line: {
    fontSize: 15,
    fontWeight: '700',
    color: '#444',
    backgroundColor: '#fff',
    borderLeftWidth: 5,
    paddingLeft: 10,
    marginVertical: 8,
  },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 48 },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 3,
    borderColor: '#ccc',
    marginRight: 16,
  },
  station: { fontSize: 17, color: '#222', flexShrink: 1 },
  stationEnd: { fontWeight: '700' },
});
