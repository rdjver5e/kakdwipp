import { useEffect, useState } from 'react';
import { AccessibilityInfo, Pressable, View } from 'react-native';
import { T } from './T';
import { StoryLink } from './Cards';
import { colors } from '@/theme';
import { useContainer } from './hooks';
import type { Story } from '@/lib/types';

/** One-line "Just in" strip that rotates through headlines. Pauses on hover/press and for reduced motion. */
export function Ticker({ items }: { items: Story[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const box = useContainer();
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduce).catch(() => {});
  }, []);
  useEffect(() => {
    if (paused || reduce || items.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 4500);
    return () => clearInterval(t);
  }, [paused, reduce, items.length]);
  if (!items.length) return null;
  const s = items[i % items.length];
  return (
    <View style={{ backgroundColor: colors.paper2, borderBottomWidth: 1, borderBottomColor: colors.line }}>
      <Pressable
        onPressIn={() => setPaused(true)}
        onPressOut={() => setPaused(false)}
        {...({ onHoverIn: () => setPaused(true), onHoverOut: () => setPaused(false) } as object)}
        accessibilityLiveRegion="none"
      >
        <StoryLink story={s} style={{ ...box, flexDirection: 'row', gap: 10, alignItems: 'center', paddingVertical: 9 }}>
          <T v="kicker" color={colors.white} style={{ backgroundColor: colors.accent, paddingHorizontal: 8, textTransform: 'uppercase' }}>Just in</T>
          <T v="small" numberOfLines={1} style={{ flex: 1 }}>{s.title}</T>
        </StoryLink>
      </Pressable>
    </View>
  );
}
