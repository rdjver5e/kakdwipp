import { Pressable, View } from 'react-native';
import { Link } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { Screen } from '@/components/Screen';
import { T } from '@/components/T';
import { SectionHead } from '@/components/Bits';
import { useLayout, useDocTitle, useCols } from '@/components/hooks';
import { PLACES } from '@/lib/sections';
import { colors, space } from '@/theme';

export const generateMetadata: GenerateMetadataFunction = () => ({ title: 'Places — Kakdwip', description: 'Places in and around Kakdwip: Sagar, Namkhana, Bakkhali, Gangasagar and more.' });

export default function Places() {
  const { mid } = useLayout();
  const colW = useCols(mid ? 3 : 2, space.md);
  useDocTitle('Places — Kakdwip');
  return (
    <Screen>
      <SectionHead title="Places" en="Places" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.md }}>
        {PLACES.map((p) => (
          <Link key={p.slug} href={`/place/${p.slug}` as never} asChild>
            <Pressable
              accessibilityRole="link"
              style={{ width: colW, backgroundColor: colors.card, padding: space.md, borderTopWidth: 4, borderTopColor: colors.accent, gap: 2 }}
            >
              <T v="h2">{p.label}</T>
              <T v="kicker" color={colors.ink2}>{p.en.toUpperCase()}</T>
            </Pressable>
          </Link>
        ))}
      </View>
    </Screen>
  );
}
