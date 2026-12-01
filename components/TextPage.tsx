import { View } from 'react-native';
import { Screen } from './Screen';
import { T } from './T';
import { BackBar } from './Bits';
import { useDocTitle } from './hooks';
import { SITE_NAME } from '@/lib/config';
import { colors, space } from '@/theme';

export interface TextSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

/** Standard layout for About, policy and legal pages. Text marked [YOUR TEXT …] is for the editor to write. */
export function TextPage({ title, intro, sections, children }: { title: string; intro?: string; sections?: TextSection[]; children?: React.ReactNode }) {
  useDocTitle(`${title} — ${SITE_NAME}`);
  return (
    <Screen narrow={780}>
      <BackBar />
      <T v="display" accessibilityRole="header">{title}</T>
      {intro ? <T v="h3" color={colors.ink2} style={{ marginTop: 8, fontFamily: 'AnekBangla_500Medium' }}>{intro}</T> : null}
      <View style={{ gap: space.md, marginTop: space.lg }}>
        {sections?.map((s, i) => (
          <View key={i} style={{ gap: 8 }}>
            {s.heading ? <T v="h1" accessibilityRole="header">{s.heading}</T> : null}
            {s.paragraphs?.map((p, j) => <T key={j} v="read">{p}</T>)}
            {s.bullets?.map((b, j) => (
              <View key={j} style={{ flexDirection: 'row', gap: 10 }}>
                <T v="read" color={colors.accent}>•</T>
                <T v="read" style={{ flex: 1 }}>{b}</T>
              </View>
            ))}
          </View>
        ))}
        {children}
      </View>
    </Screen>
  );
}

export const todo = (t: string) => `[YOUR TEXT — ${t}]`;
