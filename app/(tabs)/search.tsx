import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { Screen } from '@/components/Screen';
import { T } from '@/components/T';
import { ListRow } from '@/components/Cards';
import { Empty, SectionHead } from '@/components/Bits';
import { Link } from 'expo-router';
import { PLACES } from '@/lib/sections';
import { useData, useDocTitle } from '@/components/hooks';
import { searchStories } from '@/lib/content';
import { colors, fonts, space } from '@/theme';

export const generateMetadata: GenerateMetadataFunction = () => ({ title: 'Search — Kakdwip', description: 'Search stories, places and topics.' });

export default function Search() {
  const [q, setQ] = useState('');
  const res = useData(() => searchStories(q), [q]);
  useDocTitle('Search — Kakdwip');
  const typed = q.trim().length > 0;

  return (
    <Screen narrow={760} keyboardShouldPersistTaps="handled">
      <SectionHead title="Search" en="Search" />
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder="Kakdwip, ferry, Bakkhali…"
        placeholderTextColor={colors.ink2}
        accessibilityLabel="Search stories"
        returnKeyType="search"
        autoCorrect={false}
        style={{ fontFamily: fonts.sans, fontSize: 16, color: colors.ink, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 14, paddingVertical: 12 }}
      />
      <View style={{ marginTop: space.md }}>
        {!typed ? (
          <View style={{ gap: 10 }}>
            <Empty text="Type a word to search." />
            <T v="kicker" color={colors.ink2}>BROWSE BY PLACE</T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {PLACES.filter((p) => p.strip).map((p) => (
                <Link key={p.slug} href={`/place/${p.slug}` as never} asChild>
                  <Pressable accessibilityRole="link" style={{ borderWidth: 1.5, borderColor: colors.ink, paddingHorizontal: 12, paddingVertical: 8 }}>
                    <T v="small">{p.label}</T>
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>
        ) : res.total === 0 ? (
          <Empty text="Nothing found. Try a different word." />
        ) : (
          <>
            <T v="small" color={colors.ink2} style={{ marginBottom: 4 }}>{res.total} {res.total === 1 ? 'result' : 'results'}</T>
            {res.items.map((s) => (
              <ListRow key={s.id} story={s} />
            ))}
          </>
        )}
      </View>
    </Screen>
  );
}
