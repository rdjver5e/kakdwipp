import { Pressable, View, Linking } from 'react-native';
import { Link, useRouter, type Href } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, space } from '@/theme';
import { T } from './T';
import { SHOW_SAMPLE } from '@/lib/config';
import { placeBySlug, sectionBySlug } from '@/lib/sections';
import type { Story } from '@/lib/types';

export function Kicker({ story }: { story: Story }) {
  const place = story.places[0] ? placeBySlug(story.places[0])?.label : undefined;
  const section = sectionBySlug(story.section)?.label;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
      <T v="kicker" color={colors.accent}>{place ?? section}</T>
      {place && section && place !== section ? <T v="kicker" color={colors.ink2}>· {section}</T> : null}
      {SHOW_SAMPLE && story.sample ? (
        <View style={{ borderWidth: 1, borderColor: colors.line, paddingHorizontal: 6, borderRadius: 3 }}>
          <T v="kicker" color={colors.ink2}>Sample</T>
        </View>
      ) : null}
    </View>
  );
}

/** Section heading with a short accent rule. `href` adds a "See all" link. */
export function SectionHead({ title, en, href }: { title: string; en?: string; href?: Href }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: space.lg, marginBottom: space.sm }}>
      <View>
        <View style={{ width: 28, height: 4, backgroundColor: colors.accent, marginBottom: 6 }} />
        <T v="h1" accessibilityRole="header">{title}</T>
        {en ? <T v="kicker" color={colors.ink2}>{en.toUpperCase()}</T> : null}
      </View>
      {href ? (
        <Link href={href} asChild>
          <Pressable accessibilityRole="link" hitSlop={8}>
            <T v="small" color={colors.accent} style={{ fontFamily: 'AnekBangla_700Bold' }}>See all →</T>
          </Pressable>
        </Link>
      ) : null}
    </View>
  );
}

/** Top bar for detail screens. Works on web deep links where there is no history. */
export function BackBar({ title }: { title?: string }) {
  const router = useRouter();
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: space.sm }}>
      <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Go back" hitSlop={10} style={{ padding: 6 }}>
        <Ionicons name="arrow-back" size={24} color={colors.ink} />
      </Pressable>
      {title ? <T v="small" color={colors.ink2}>{title}</T> : null}
    </View>
  );
}

export const openUrl = (url: string) => Linking.openURL(url).catch(() => {});

export function Empty({ text }: { text: string }) {
  return (
    <View style={{ paddingVertical: space.xl, alignItems: 'center' }}>
      <T color={colors.ink2}>{text}</T>
    </View>
  );
}
