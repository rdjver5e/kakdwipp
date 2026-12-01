import { useLocalSearchParams } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { StoryListScreen } from '@/components/StoryListScreen';
import { NotFound } from '@/components/NotFound';
import { getSectionStories } from '@/lib/content';
import { SECTIONS, sectionBySlug } from '@/lib/sections';
import { SITE_NAME } from '@/lib/config';

// Pre-render one HTML page per section at build time.
export function generateStaticParams() {
  return SECTIONS.map((s) => ({ section: s.slug }));
}

export const generateMetadata: GenerateMetadataFunction = (_request, params) => {
  const section = sectionBySlug(String(params?.section));
  return section
    ? { title: `${section.label} — ${SITE_NAME}`, description: section.description }
    : { title: `Not found — ${SITE_NAME}` };
};

export default function SectionScreen() {
  const { section: slug } = useLocalSearchParams<{ section: string }>();
  const section = sectionBySlug(String(slug));
  if (!section) return <NotFound />;
  return (
    <StoryListScreen
      key={section.slug}
      title={section.label}
      en={section.en}
      description={section.description}
      load={(p) => getSectionStories(section.slug, p)}
    />
  );
}
