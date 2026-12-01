import { Pressable, View } from 'react-native';
import { Link } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { TextPage, todo } from '@/components/TextPage';
import { T } from '@/components/T';
import { getAllStories } from '@/lib/content';
import { storyPath, SITE_NAME } from '@/lib/config';
import { fmtDate } from '@/lib/format';
import { colors } from '@/theme';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: `Corrections — ${SITE_NAME}`,
  description: 'Corrections and clarifications published on Kakdwip.',
});

export default function Corrections() {
  const fixed = getAllStories().filter((s) => s.correction);
  return (
    <TextPage
      title="Corrections"
      intro="When we get something wrong, we fix it and say so."
      sections={[{ heading: 'How to report an error', paragraphs: [todo('Email or WhatsApp for corrections, and how fast you aim to respond')] }]}
    >
      <T v="h1">Published corrections</T>
      {fixed.length === 0 ? (
        <T color={colors.ink2}>No corrections have been published yet.</T>
      ) : (
        fixed.map((s) => (
          <Link key={s.id} href={storyPath(s) as never} asChild>
            <Pressable accessibilityRole="link" style={{ borderTopWidth: 1, borderTopColor: colors.line, paddingVertical: 12, gap: 4 }}>
              <T v="h3">{s.title}</T>
              <T v="small" color={colors.ink2}>{fmtDate(s.updatedAt ?? s.publishedAt)}</T>
              <T>{s.correction}</T>
            </Pressable>
          </Link>
        ))
      )}
      <View />
    </TextPage>
  );
}
