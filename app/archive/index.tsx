import { Pressable, View } from 'react-native';
import { Link } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { Screen } from '@/components/Screen';
import { T } from '@/components/T';
import { BackBar } from '@/components/Bits';
import { useDocTitle } from '@/components/hooks';
import { getArchive, getAuthors, getTags } from '@/lib/content';
import { monthName } from '@/lib/format';
import { SITE_NAME } from '@/lib/config';
import { colors, space } from '@/theme';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: `Archive — ${SITE_NAME}`,
  description: 'Browse every story by month, topic or author.',
});

const chip = { borderWidth: 1.5, borderColor: colors.ink, paddingHorizontal: 12, paddingVertical: 8 };

export default function Archive() {
  useDocTitle(`Archive — ${SITE_NAME}`);
  const months = getArchive();
  const years = [...new Set(months.map((m) => m.year))];
  return (
    <Screen narrow={780}>
      <BackBar />
      <T v="display" accessibilityRole="header">Archive</T>
      <T color={colors.ink2} style={{ marginTop: 6 }}>Every story, by month, topic or author.</T>

      {years.map((y) => (
        <View key={y} style={{ marginTop: space.lg }}>
          <T v="h1">{y}</T>
          {months.filter((m) => m.year === y).map((m) => (
            <Link key={`${m.year}-${m.month}`} href={`/archive/${m.year}/${m.month}` as never} asChild>
              <Pressable accessibilityRole="link" style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.line }}>
                <T v="h3">{monthName(m.month)}</T>
                <T color={colors.ink2}>{m.count} {m.count === 1 ? 'story' : 'stories'}</T>
              </Pressable>
            </Link>
          ))}
        </View>
      ))}

      <T v="h1" style={{ marginTop: space.xl }}>Topics</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
        {getTags().map((t) => (
          <Link key={t.slug} href={`/tag/${t.slug}` as never} asChild>
            <Pressable accessibilityRole="link" style={chip}><T v="small">{t.name} ({t.count})</T></Pressable>
          </Link>
        ))}
      </View>

      <T v="h1" style={{ marginTop: space.xl }}>Authors</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
        {getAuthors().map((a) => (
          <Link key={a.slug} href={`/author/${a.slug}` as never} asChild>
            <Pressable accessibilityRole="link" style={chip}><T v="small">{a.name} ({a.count})</T></Pressable>
          </Link>
        ))}
      </View>
    </Screen>
  );
}
