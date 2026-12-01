import { useState } from 'react';
import { Pressable, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { Screen } from '@/components/Screen';
import { T } from '@/components/T';
import { Photo } from '@/components/Photo';
import { BackBar, Kicker, SectionHead, openUrl } from '@/components/Bits';
import { CompactCard, StoryLink } from '@/components/Cards';
import { ShareBar } from '@/components/ShareBar';
import { NotFound } from '@/components/NotFound';
import { useData, useDocTitle, useLayout, useCols } from '@/components/hooks';
import { getAdjacent, getAllStories, getRelated, getStory } from '@/lib/content';
import { fmtDateTime, readingMinutes } from '@/lib/format';
import { SITE_NAME, storyUrl } from '@/lib/config';
import { colors, READ_W, space, type } from '@/theme';
import type { Block, Story } from '@/lib/types';

// Pre-render one HTML page per story at build time.
export function generateStaticParams() {
  return getAllStories().map((s) => ({ section: s.section, slug: s.slug }));
}

export const generateMetadata: GenerateMetadataFunction = (_request, params) => {
  const story = getStory(String(params?.section), String(params?.slug));
  if (!story) return { title: `Not found — ${SITE_NAME}` };
  return {
    title: `${story.title} — ${SITE_NAME}`,
    description: story.standfirst,
    openGraph: { title: story.title, description: story.standfirst, ...(story.cover?.src ? { images: story.cover.src } : {}) },
  };
};

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'p':
      return <T v="read" style={{ marginBottom: 18 }}>{b.text}</T>;
    case 'h2':
      return <T v="readBold" style={{ marginTop: 12, marginBottom: 8 }} accessibilityRole="header">{b.text}</T>;
    case 'quote':
      return (
        <View style={{ borderLeftWidth: 4, borderLeftColor: colors.accent, paddingLeft: 16, marginVertical: 14 }}>
          <T style={{ ...type.readBold, fontFamily: 'NotoSerifBengali_400Regular' }}>{b.text}</T>
          {b.cite ? <T v="small" color={colors.ink2} style={{ marginTop: 6 }}>— {b.cite}</T> : null}
        </View>
      );
    case 'list':
      return (
        <View style={{ marginBottom: 18, gap: 6 }}>
          {b.items.map((it, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
              <T v="read" color={colors.accent}>{b.ordered ? `${i + 1}.` : '•'}</T>
              <T v="read" style={{ flex: 1 }}>{it}</T>
            </View>
          ))}
        </View>
      );
    case 'image':
      return (
        <View style={{ marginVertical: 14 }}>
          <Photo cover={{ src: b.src, alt: b.alt }} />
          {b.caption || b.credit ? <T v="small" color={colors.ink2} style={{ marginTop: 6 }}>{[b.caption, b.credit].filter(Boolean).join(' · ')}</T> : null}
        </View>
      );
    case 'video':
      return b.youtubeId ? (
        <Pressable accessibilityRole="link" onPress={() => openUrl(`https://www.youtube.com/watch?v=${b.youtubeId}`)} style={{ marginVertical: 14 }}>
          <T color={colors.accent}>▶ Watch the video on YouTube</T>
        </Pressable>
      ) : null;
  }
}

function Body({ story }: { story: Story }) {
  const { wide } = useLayout();
  const relCol = useCols(3, space.md);
  const related = useData(() => getRelated(story), [story.id]);
  const adj = useData(() => getAdjacent(story), [story.id]);
  const texts = story.body.flatMap((b) => ('text' in b ? [b.text] : []));

  return (
    <>
      <View style={{ width: '100%', maxWidth: READ_W, alignSelf: 'center' }}>
        <Kicker story={story} />
        <T v="display" style={{ marginTop: 8 }} accessibilityRole="header">{story.title}</T>
        <T v="h3" color={colors.ink2} style={{ marginTop: 8, fontFamily: 'AnekBangla_500Medium' }}>{story.standfirst}</T>
        <T v="small" color={colors.ink2} style={{ marginVertical: space.md }}>
          {story.author} · {fmtDateTime(story.publishedAt)} · {readingMinutes(texts)} min read
        </T>
      </View>

      <View style={{ width: '100%', maxWidth: wide ? 900 : undefined, alignSelf: 'center' }}>
        <Photo cover={story.cover} ratio={16 / 9} />
        {story.cover?.caption || story.cover?.credit ? (
          <T v="small" color={colors.ink2} style={{ marginTop: 6 }}>{[story.cover.caption, story.cover.credit].filter(Boolean).join(' · ')}</T>
        ) : null}
      </View>

      <View style={{ width: '100%', maxWidth: READ_W, alignSelf: 'center', marginTop: space.lg }}>
        {story.body.map((b, i) => <BlockView key={i} b={b} />)}
        {story.sourceCredit ? <T v="small" color={colors.ink2}>{story.sourceCredit}</T> : null}
        {story.correction ? (
          <View style={{ backgroundColor: colors.accentSoft, padding: 12, marginTop: 12 }}>
            <T v="small"><T v="small" style={{ fontFamily: 'AnekBangla_700Bold' }}>Correction: </T>{story.correction}</T>
          </View>
        ) : null}
        <View style={{ marginTop: space.lg }}><ShareBar url={storyUrl(story)} title={story.title} /></View>
        {story.tags.length ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: space.md }}>
            {story.tags.map((t) => (
              <View key={t} style={{ backgroundColor: colors.paper2, paddingHorizontal: 10, paddingVertical: 4 }}>
                <T v="small" color={colors.ink2}>{t}</T>
              </View>
            ))}
          </View>
        ) : null}

        {adj ? (
          <View style={{ marginTop: space.lg, gap: 12 }}>
            {adj.newer ? (
              <StoryLink story={adj.newer} style={{ borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 10 }}>
                <T v="kicker" color={colors.ink2}>← Newer</T>
                <T v="h3">{adj.newer.title}</T>
              </StoryLink>
            ) : null}
            {adj.older ? (
              <StoryLink story={adj.older} style={{ borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 10 }}>
                <T v="kicker" color={colors.ink2}>Older →</T>
                <T v="h3">{adj.older.title}</T>
              </StoryLink>
            ) : null}
          </View>
        ) : null}
      </View>

      {related?.length ? (
        <>
          <SectionHead title="Read more" en="Related" />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.md }}>
            {related.map((s) => (
              <View key={s.id} style={{ width: wide ? relCol : '100%' }}>
                <CompactCard story={s} />
              </View>
            ))}
          </View>
        </>
      ) : null}
    </>
  );
}

export default function StoryScreen() {
  const { section, slug } = useLocalSearchParams<{ section: string; slug: string }>();
  const [progress, setProgress] = useState(0);
  const story = useData(() => getStory(String(section), String(slug)), [section, slug]);
  useDocTitle(story ? `${story.title} — ${SITE_NAME}` : undefined);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const max = contentSize.height - layoutMeasurement.height;
    setProgress(max > 0 ? Math.min(1, Math.max(0, contentOffset.y / max)) : 0);
  };

  if (!story) return <NotFound />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.paper }}>
      <Screen onScroll={onScroll} scrollEventThrottle={32}>
        <BackBar title={story.sample ? 'Sample story' : undefined} />
        <Body story={story} />
      </Screen>
      <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3 }}>
        <View style={{ height: 3, width: `${progress * 100}%`, backgroundColor: colors.accent }} />
      </View>
    </View>
  );
}
