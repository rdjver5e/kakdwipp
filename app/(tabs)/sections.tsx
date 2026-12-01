import { Pressable, View } from 'react-native';
import { Link } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { Screen } from '@/components/Screen';
import { T } from '@/components/T';
import { SectionHead, openUrl } from '@/components/Bits';
import { useDocTitle } from '@/components/hooks';
import { SECTIONS } from '@/lib/sections';
import { SOCIAL } from '@/lib/config';
import { colors, space } from '@/theme';

export const generateMetadata: GenerateMetadataFunction = () => ({ title: 'Sections — Kakdwip', description: 'All sections of Kakdwip.' });

export default function Sections() {
  useDocTitle('Sections — Kakdwip');
  return (
    <Screen narrow={760}>
      <SectionHead title="Sections" en="Sections" />
      {SECTIONS.map((s) => (
        <Link key={s.slug} href={`/${s.slug}` as never} asChild>
          <Pressable accessibilityRole="link" style={{ paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.line, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <T v="h2">{s.label}</T>
              <T v="kicker" color={colors.ink2}>{s.en.toUpperCase()}</T>
            </View>
            <T color={colors.accent}>→</T>
          </Pressable>
        </Link>
      ))}

      <View style={{ marginTop: space.lg, gap: 10, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: space.md }}>
        {([['About us', '/about'], ['Contact & tips', '/contact'], ['Editorial policy', '/editorial-policy'], ['Corrections', '/corrections'], ['Archive', '/archive'], ['Advertise', '/advertise'], ['Privacy policy', '/privacy'], ['Terms of use', '/terms']] as const).map(([n, h]) => (
          <Link key={h} href={h} asChild>
            <Pressable accessibilityRole="link"><T v="h3" color={colors.accent}>{n}</T></Pressable>
          </Link>
        ))}
        {(['facebook', 'instagram', 'youtube'] as const).map((k) => (
          <Pressable key={k} accessibilityRole="link" onPress={() => openUrl(SOCIAL[k])}>
            <T color={colors.ink2}>{k === 'facebook' ? 'Facebook' : k === 'instagram' ? 'Instagram' : 'YouTube'}</T>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
