import { useLocalSearchParams } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { StoryListScreen } from '@/components/StoryListScreen';
import { NotFound } from '@/components/NotFound';
import { getTag, getTags, getTagStories } from '@/lib/content';
import { SITE_NAME } from '@/lib/config';

export function generateStaticParams() {
  return getTags().map((t) => ({ tag: t.slug }));
}

export const generateMetadata: GenerateMetadataFunction = (_request, params) => {
  const tag = getTag(String(params?.tag));
  return tag ? { title: `${tag.name} — ${SITE_NAME}`, description: `Stories tagged ${tag.name}.` } : { title: `Not found — ${SITE_NAME}` };
};

export default function TagScreen() {
  const { tag: slug } = useLocalSearchParams<{ tag: string }>();
  const tag = getTag(String(slug));
  if (!tag) return <NotFound />;
  return <StoryListScreen key={tag.slug} title={tag.name} en="Topic" load={(p) => getTagStories(tag.slug, p)} />;
}
