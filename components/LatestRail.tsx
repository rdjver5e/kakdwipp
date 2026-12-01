import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Link } from 'expo-router';
import { T } from './T';
import { TimelineRow } from './Cards';
import { colors, space } from '@/theme';
import type { Story } from '@/lib/types';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'local', label: 'Local' },
  { id: 'state', label: 'State' },
] as const;

/** The "Latest" timeline with All / Local / State filter chips. */
export function LatestRail({ stories }: { stories: Story[] }) {
  const [f, setF] = useState<(typeof FILTERS)[number]['id']>('all');
  const shown = stories.filter((s) => f === 'all' || (f === 'state') === (s.section === 'state-nation'));
  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: space.sm, gap: 8, flexWrap: 'wrap' }}>
        <T v="h2" accessibilityRole="header">Latest</T>
        <View style={{ flexDirection: 'row', gap: 6 }} accessibilityRole="radiogroup">
          {FILTERS.map((x) => {
            const on = f === x.id;
            return (
              <Pressable
                key={x.id}
                accessibilityRole="radio"
                accessibilityState={{ selected: on }}
                onPress={() => setF(x.id)}
                style={{ minHeight: 34, paddingHorizontal: 12, justifyContent: 'center', borderWidth: 1.5, borderColor: colors.ink, backgroundColor: on ? colors.ink : 'transparent' }}
              >
                <T v="small" color={on ? colors.paper : colors.ink} style={{ fontFamily: 'AnekBangla_700Bold' }}>{x.label}</T>
              </Pressable>
            );
          })}
        </View>
      </View>
      {shown.length === 0 ? <T color={colors.ink2}>Nothing here right now.</T> : shown.slice(0, 6).map((s, i, a) => <TimelineRow key={s.id} story={s} last={i === a.length - 1} />)}
      <Link href="/kakdwip" asChild>
        <Pressable accessibilityRole="link" style={{ marginTop: 4 }}>
          <T v="h3" color={colors.accent}>All latest news →</T>
        </Pressable>
      </Link>
    </View>
  );
}
