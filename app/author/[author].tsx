import { useLocalSearchParams } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { StoryListScreen } from '@/components/StoryListScreen';
import { NotFound } from '@/components/NotFound';
import { getAuthor, getAuthors, getAuthorStories } from '@/lib/content';
import { SITE_NAME } from '@/lib/config';

export function generateStaticParams() {
  return getAuthors().map((a) => ({ author: a.slug }));
}

export const generateMetadata: GenerateMetadataFunction = (_request, params) => {
  const a = getAuthor(String(params?.author));
  return a ? { title: `${a.name} — ${SITE_NAME}`, description: `Stories by ${a.name}.` } : { title: `Not found — ${SITE_NAME}` };
};

export default function AuthorScreen() {
  const { author: slug } = useLocalSearchParams<{ author: string }>();
  const a = getAuthor(String(slug));
  if (!a) return <NotFound />;
  return <StoryListScreen key={a.slug} title={a.name} en="Author" load={(p) => getAuthorStories(a.slug, p)} />;
}
