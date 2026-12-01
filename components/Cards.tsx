import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Link } from 'expo-router';
import { colors, space } from '@/theme';
import { T } from './T';
import { Photo } from './Photo';
import { Kicker } from './Bits';
import { placeBySlug } from '@/lib/sections';
import { timeAgo } from '@/lib/format';
import { storyPath } from '@/lib/config';
import type { Story } from '@/lib/types';

/**
 * Wraps any story UI in a link to its article.
 *
 * NOTE: `<Link asChild>` renders through Radix's Slot, which merges the `style` prop by
 * *spreading* it (`{...slotStyle, ...childStyle}`). A function style —
 * `style={({ pressed }) => ...}` — spreads to `{}` and is silently dropped on web, taking every
 * layout style with it. So we keep the style a plain object and track the pressed state
 * ourselves instead.
 */
export function StoryLink({ story, children, style }: { story: Story; children: React.ReactNode; style?: object }) {
  const [pressed, setPressed] = useState(false);
  const merged = { ...(style ?? {}), opacity: pressed ? 0.75 : 1 };
  return (
    <Link href={storyPath(story) as never} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={story.title}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={merged}
      >
        {children}
      </Pressable>
    </Link>
  );
}

/** Big opening story: photo with a panel that overlaps its bottom edge. */
export function LeadCard({ story, wide }: { story: Story; wide?: boolean }) {
  return (
    <StoryLink story={story}>
      <Photo cover={story.cover} ratio={wide ? 16 / 9 : 4 / 3} />
      <View
        style={{
          backgroundColor: colors.card,
          borderTopWidth: 4,
          borderTopColor: colors.accent,
          marginTop: -space.lg,
          marginHorizontal: wide ? space.lg : space.sm,
          padding: space.md,
          gap: 8,
        }}
      >
        <Kicker story={story} />
        <T v={wide ? 'display' : 'h1'}>{story.title}</T>
        <T color={colors.ink2}>{story.standfirst}</T>
        <T v="small" color={colors.ink2}>{timeAgo(story.publishedAt)} · {story.author}</T>
      </View>
    </StoryLink>
  );
}

/** Timeline row for the "Latest" list: time on the left, rule down the side. */
export function TimelineRow({ story, last }: { story: Story; last?: boolean }) {
  return (
    <StoryLink story={story} style={{ flexDirection: 'row', gap: 12 }}>
      <View style={{ alignItems: 'center', width: 12 }}>
        <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: colors.accent, marginTop: 8 }} />
        {!last ? <View style={{ flex: 1, width: 1, backgroundColor: colors.line }} /> : null}
      </View>
      <View style={{ flex: 1, paddingBottom: space.md, gap: 2 }}>
        <T v="kicker" color={colors.ink2}>{timeAgo(story.publishedAt)}</T>
        <T v="h3">{story.title}</T>
      </View>
    </StoryLink>
  );
}

export function NumberedPick({ story, n }: { story: Story; n: number }) {
  return (
    <StoryLink story={story} style={{ flexDirection: 'row', gap: 14, paddingVertical: 12, borderTopWidth: 1, borderTopColor: colors.line }}>
      <T style={{ fontFamily: 'AnekBangla_800ExtraBold', fontSize: 34, lineHeight: 44, color: colors.accent, width: 40 }}>{n}</T>
      <View style={{ flex: 1, gap: 4 }}>
        <Kicker story={story} />
        <T v="h2">{story.title}</T>
      </View>
    </StoryLink>
  );
}

/** Photo-on-top card used in horizontal carousels and grids. */
export function CompactCard({ story, width }: { story: Story; width?: number }) {
  return (
    <StoryLink story={story} style={{ width, gap: 8 }}>
      <Photo cover={story.cover} ratio={4 / 3} />
      <Kicker story={story} />
      <T v="h3">{story.title}</T>
    </StoryLink>
  );
}

/** Photo-left row for lists (section, place, search). */
export function ListRow({ story }: { story: Story }) {
  return (
    <StoryLink story={story} style={{ flexDirection: 'row', gap: 12, paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.line }}>
      <View style={{ width: 112 }}>
        <Photo cover={story.cover} ratio={1} />
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <Kicker story={story} />
        <T v="h3">{story.title}</T>
        <T v="small" color={colors.ink2} numberOfLines={2}>{story.standfirst}</T>
        <T v="kicker" color={colors.ink2}>{timeAgo(story.publishedAt)}</T>
      </View>
    </StoryLink>
  );
}

/** "Sagar · 12 min ago" line under a headline. */
export function Meta({ story }: { story: Story }) {
  const place = story.places[0] ? placeBySlug(story.places[0])?.label : undefined;
  return <T v="small" color={colors.ink2}>{[place, timeAgo(story.publishedAt)].filter(Boolean).join(' · ')}</T>;
}

/** Text-only row: headline plus meta, with a rule above. */
export function StoryRow({ story }: { story: Story }) {
  return (
    <StoryLink story={story} style={{ paddingVertical: 10, borderTopWidth: 1, borderTopColor: colors.line, gap: 2 }}>
      <T v="h3">{story.title}</T>
      <Meta story={story} />
    </StoryLink>
  );
}
