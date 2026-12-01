import { Platform, Pressable, ScrollView, View } from 'react-native';
import { Link } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { Screen, Wrap } from '@/components/Screen';
import { T } from '@/components/T';
import { Photo } from '@/components/Photo';
import { Ticker } from '@/components/Ticker';
import { LatestRail } from '@/components/LatestRail';
import { SectionHead, openUrl } from '@/components/Bits';
import { CompactCard, LeadCard, ListRow, Meta, NumberedPick, StoryLink, StoryRow } from '@/components/Cards';
import { useData, useDocTitle, useLayout, useCols } from '@/components/hooks';
import { getHome } from '@/lib/content';
import { PLACES, placeBySlug } from '@/lib/sections';
import { SITE_NAME, SOCIAL } from '@/lib/config';
import { dateLine } from '@/lib/format';
import { colors, fonts, space } from '@/theme';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: `${SITE_NAME} — News from Kakdwip and around`,
  description: 'News, people, culture and travel from Kakdwip and around.',
});

const EXPLORE = ['bakkhali', 'henry-island', 'gangasagar', 'mousuni', 'sundarban', 'lot-8'];
const TIP_URL = process.env.EXPO_PUBLIC_TIP_URL;

export default function Home() {
  const h = useData(getHome, []);
  const { wide, mid } = useLayout();
  const byPlaceCol = useCols(2, space.lg);
  const mosaicCol = useCols(2, space.md);
  useDocTitle(`${SITE_NAME} — News from Kakdwip and around`);
  const desktopWeb = Platform.OS === 'web' && wide; // the site header already shows masthead and place bar
  const [video, ...moreVideos] = h.videos;

  return (
    <Screen bare>
      {desktopWeb ? null : (
        <Wrap>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: space.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ width: 14, height: 34, backgroundColor: colors.accent }} />
              <T style={{ fontFamily: fonts.sansHeavy, fontSize: 30, lineHeight: 40 }}>{SITE_NAME}</T>
            </View>
            <T v="small" color={colors.ink2} style={{ maxWidth: 120, textAlign: 'right' }}>{dateLine()}</T>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: space.md }}>
            {PLACES.filter((p) => p.strip).map((p) => (
              <Link key={p.slug} href={`/place/${p.slug}` as never} asChild>
                <Pressable accessibilityRole="link" style={{ backgroundColor: colors.ink, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 }}>
                  <T v="small" color={colors.white} style={{ fontFamily: fonts.sansMedium }}>{p.label}</T>
                </Pressable>
              </Link>
            ))}
          </ScrollView>
        </Wrap>
      )}

      <Ticker items={h.ticker} />

      {/* Lead + latest timeline */}
      <Wrap style={{ paddingTop: space.lg }}>
        {h.breaking && h.breaking.id !== h.lead.id ? (
          <StoryLink story={h.breaking} style={{ backgroundColor: colors.accent, padding: 10, marginBottom: space.md, flexDirection: 'row', gap: 10 }}>
            <T v="kicker" color={colors.white} style={{ fontFamily: 'AnekBangla_800ExtraBold', textTransform: 'uppercase' }}>Breaking</T>
            <T v="small" color={colors.white} numberOfLines={1} style={{ flex: 1 }}>{h.breaking.title}</T>
          </StoryLink>
        ) : null}
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 32 : space.lg, alignItems: 'flex-start' }}>
          {/* 12-col desktop grid: lead = 8 cols, Latest rail = 4 cols */}
          <View style={{ flex: wide ? 8 : undefined, width: wide ? undefined : '100%', minWidth: 0 }}>
            <LeadCard story={h.lead} wide={wide} />
          </View>
          <View style={{ flex: wide ? 4 : undefined, width: wide ? undefined : '100%', minWidth: 0 }}>
            <LatestRail stories={h.latest} />
          </View>
        </View>

        {/* Numbered picks */}
        <View accessibilityLabel="Today’s picks" style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 32 : 0, marginTop: space.lg }}>
          {h.picks.map((s, i) => (
            <View key={s.id} style={{ flex: wide ? 1 : undefined, minWidth: 0 }}>
              <NumberedPick story={s} n={i + 1} />
            </View>
          ))}
        </View>
      </Wrap>

      {/* News by place */}
      <Wrap>
        <SectionHead title="News by place" href="/kakdwip" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.lg }}>
          {h.byPlace.map(({ place, stories }) => {
            const [first, ...rest] = stories;
            const p = placeBySlug(place);
            return (
              <View
                key={place}
                style={wide ? { flex: 1, minWidth: 0, gap: 8 } : { width: mid ? byPlaceCol : '100%', gap: 8 }}
              >
                <Link href={`/place/${place}` as never} asChild>
                  <Pressable accessibilityRole="link" style={{ borderTopWidth: 3, borderTopColor: colors.ink, paddingTop: 8 }}>
                    <T v="h2" color={colors.accent}>{p?.label} →</T>
                  </Pressable>
                </Link>
                {first ? <CompactCard story={first} /> : null}
                {rest.map((s) => <StoryRow key={s.id} story={s} />)}
              </View>
            );
          })}
        </View>
      </Wrap>

      {/* People & stories */}
      <View style={{ backgroundColor: colors.paper2, marginTop: space.xl, paddingBottom: space.lg }}>
        <Wrap>
          <SectionHead title="People & stories" href="/people" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.md }} accessibilityLabel="People & stories — scroll sideways">
            {h.people.map((s) => (
              <StoryLink key={s.id} story={s} style={{ width: wide ? 300 : 230, gap: 8 }}>
                <Photo cover={s.cover ? { ...s.cover, alt: s.cover.alt } : { alt: 'Portrait' }} ratio={4 / 5} />
                <T v="h3">{s.title}</T>
                <T v="small" color={colors.ink2} numberOfLines={3}>{s.standfirst}</T>
              </StoryLink>
            ))}
          </ScrollView>
        </Wrap>
      </View>

      {/* Culture & life mosaic */}
      <Wrap>
        <SectionHead title="Culture & life" href="/culture-life" />
        {wide ? (
          <View style={{ flexDirection: 'row', gap: space.lg }}>
            <View style={{ flex: 1.3, minWidth: 0 }}>{h.culture[0] ? <LeadCard story={h.culture[0]} /> : null}</View>
            <View style={{ flex: 1, minWidth: 0 }}>{h.culture.slice(1).map((s) => <ListRow key={s.id} story={s} />)}</View>
          </View>
        ) : (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.md }}>
            {h.culture.map((s) => (
              <View key={s.id} style={{ width: mid ? mosaicCol : '100%' }}><CompactCard story={s} /></View>
            ))}
          </View>
        )}
      </Wrap>

      {/* Desk notes */}
      <Wrap style={{ marginTop: space.xl }}>
        <View style={{ flexDirection: mid ? 'row' : 'column', gap: space.lg }}>
          {([['Business', '/business', h.business], ['Education', '/education', h.education], ['Sports', '/sports', h.sports]] as const).map(([t, href, list]) => (
            <View key={t} style={{ flex: mid ? 1 : undefined, minWidth: 0 }}>
              <Link href={href} asChild>
                <Pressable accessibilityRole="link" style={{ borderTopWidth: 3, borderTopColor: colors.ink, paddingTop: 8, marginBottom: 4 }}>
                  <T v="h2">{t} →</T>
                </Pressable>
              </Link>
              {list.map((s) => <StoryRow key={s.id} story={s} />)}
            </View>
          ))}
        </View>
      </Wrap>

      {/* Explore index (dark band) */}
      <View style={{ backgroundColor: colors.ink, marginTop: space.xl, paddingVertical: space.lg }}>
        <Wrap>
          <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 48 : space.lg }}>
            <View style={{ flex: wide ? 2 : undefined, minWidth: 0 }}>
              <T v="h1" color={colors.paper} accessibilityRole="header">Explore Kakdwip</T>
              {EXPLORE.map((slug) => {
                const p = PLACES.find((x) => x.slug === slug);
                if (!p) return null;
                return (
                  <Link key={slug} href={`/place/${slug}` as never} asChild>
                    <Pressable accessibilityRole="link" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#33404D' }}>
                      <T v="h1" color={colors.paper}>{p.label}</T>
                      <T v="kicker" color="#A9B4C0">{p.en.toUpperCase()}</T>
                    </Pressable>
                  </Link>
                );
              })}
            </View>
            <View style={{ flex: wide ? 1 : undefined, minWidth: 0, gap: 8 }}>
              <T v="h3" color="#A9B4C0">Events (sample — editor to add)</T>
              {[0, 1, 2].map((i) => (
                <T key={i} color={colors.paper} style={{ borderTopWidth: 1, borderTopColor: '#33404D', paddingVertical: 10 }}>[Event name] · [Date] · [Place]</T>
              ))}
            </View>
          </View>
        </Wrap>
      </View>

      {/* Video */}
      <Wrap>
        <SectionHead title="Video" href="/video" />
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: space.lg }}>
          {video ? (
            <View style={{ flex: wide ? 2 : undefined, minWidth: 0, gap: 8 }}>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={`Play video: ${video.title}`}
                onPress={() => openUrl(video.youtubeId ? `https://www.youtube.com/watch?v=${video.youtubeId}` : SOCIAL.youtube)}
              >
                <Photo cover={video.cover} ratio={16 / 9} />
                <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
                  <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
                    <T color={colors.white} style={{ fontSize: 26 }}>▶</T>
                  </View>
                </View>
              </Pressable>
              <StoryLink story={video}><T v="h1">{video.title}</T></StoryLink>
              <Meta story={video} />
            </View>
          ) : null}
          <View style={{ flex: wide ? 1 : undefined, minWidth: 0, gap: 4 }}>
            {moreVideos.map((s) => (
              <StoryLink key={s.id} story={s} style={{ flexDirection: 'row', gap: 10, alignItems: 'center', paddingVertical: 8 }}>
                <View style={{ width: wide ? 160 : 120 }}><Photo cover={s.cover} ratio={16 / 9} /></View>
                <T v="h3" style={{ flex: 1 }}>{s.title}</T>
              </StoryLink>
            ))}
            <Pressable accessibilityRole="link" onPress={() => openUrl(SOCIAL.youtube)}>
              <T v="h3" color={colors.accent}>YouTube channel →</T>
            </Pressable>
          </View>
        </View>
      </Wrap>

      {/* Tip strip */}
      <View style={{ backgroundColor: colors.accentSoft, marginTop: space.xl, paddingVertical: space.lg }}>
        <Wrap style={{ flexDirection: mid ? 'row' : 'column', alignItems: mid ? 'center' : 'flex-start', justifyContent: 'space-between', gap: space.md }}>
          <T v="h2" style={{ flex: mid ? 1 : undefined }}>Have news or photos from your area? Tell us.</T>
          {TIP_URL ? (
            <Pressable accessibilityRole="link" onPress={() => openUrl(TIP_URL)} style={{ backgroundColor: colors.accent, paddingVertical: 12, paddingHorizontal: 20 }}>
              <T v="h3" color={colors.white}>Send a tip</T>
            </Pressable>
          ) : (
            <Link href="/contact" asChild>
              <Pressable accessibilityRole="link" style={{ backgroundColor: colors.accent, paddingVertical: 12, paddingHorizontal: 20 }}>
                <T v="h3" color={colors.white}>Send a tip</T>
              </Pressable>
            </Link>
          )}
        </Wrap>
      </View>
    </Screen>
  );
}
