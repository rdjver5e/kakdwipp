import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Screen } from './Screen';
import { T } from './T';
import { ListRow } from './Cards';
import { BackBar, Empty } from './Bits';
import { useDocTitle } from './hooks';
import { colors, space } from '@/theme';
import type { Page, Story } from '@/lib/types';

/** Shared by section and place screens: heading, description, stories, "load more". */
export function StoryListScreen({
  title, en, description, load,
}: {
  title: string;
  en: string;
  description?: string;
  load: (page: number) => Page<Story>;
}) {
  const [shown, setShown] = useState(1);
  useDocTitle(`${title} — Kakdwip`);

  // Page 1 is computed during render, so it is part of the pre-rendered HTML.
  const pages = Array.from({ length: shown }, (_, i) => load(i + 1));
  const items = pages.flatMap((p) => p.items);
  const { total, pages: pageCount } = pages[0];

  return (
    <Screen narrow={760}>
      <BackBar />
      <View style={{ width: 28, height: 4, backgroundColor: colors.accent, marginBottom: 6 }} />
      <T v="display" accessibilityRole="header">{title}</T>
      <T v="kicker" color={colors.ink2}>{en.toUpperCase()}</T>
      {description ? <T color={colors.ink2} style={{ marginTop: 8 }}>{description}</T> : null}
      <View style={{ marginTop: space.md }}>
        {total === 0 ? <Empty text="No stories here yet." /> : items.map((s) => <ListRow key={s.id} story={s} />)}
      </View>
      {shown < pageCount ? (
        <Pressable onPress={() => setShown(shown + 1)} accessibilityRole="button" style={{ borderWidth: 1, borderColor: colors.accent, padding: 12, alignItems: 'center', marginTop: space.md }}>
          <T v="h3" color={colors.accent}>Load more ({total - items.length} left)</T>
        </Pressable>
      ) : null}
    </Screen>
  );
}
