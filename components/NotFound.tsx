import { Pressable, View } from 'react-native';
import { Link } from 'expo-router';
import { Screen } from './Screen';
import { T } from './T';
import { ListRow } from './Cards';
import { getHome } from '@/lib/content';
import { colors, space } from '@/theme';

/** 404 page: says what happened, offers search, and lists the latest stories. */
export function NotFound() {
  const latest = getHome().latest.slice(0, 4);
  return (
    <Screen narrow={760}>
      <View style={{ paddingTop: 56, paddingBottom: space.lg, gap: space.md }}>
        <T v="kicker" color={colors.accent}>404</T>
        <T v="display">This page could not be found</T>
        <T color={colors.ink2}>The link may be old. Try searching, or go back to the home page.</T>
        <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
          <Link href="/search" asChild>
            <Pressable accessibilityRole="link" style={{ backgroundColor: colors.accent, paddingVertical: 12, paddingHorizontal: 20 }}>
              <T v="h3" color={colors.white}>Search</T>
            </Pressable>
          </Link>
          <Link href="/" asChild>
            <Pressable accessibilityRole="link" style={{ borderWidth: 1.5, borderColor: colors.ink, paddingVertical: 12, paddingHorizontal: 20 }}>
              <T v="h3">Home</T>
            </Pressable>
          </Link>
        </View>
      </View>
      <T v="h1">Latest stories</T>
      {latest.map((s) => <ListRow key={s.id} story={s} />)}
    </Screen>
  );
}
