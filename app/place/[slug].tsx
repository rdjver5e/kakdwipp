import { useLocalSearchParams } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { StoryListScreen } from '@/components/StoryListScreen';
import { NotFound } from '@/components/NotFound';
import { getPlaceStories } from '@/lib/content';
import { PLACES, placeBySlug } from '@/lib/sections';
import { SITE_NAME } from '@/lib/config';

export function generateStaticParams() {
  return PLACES.map((p) => ({ slug: p.slug }));
}

export const generateMetadata: GenerateMetadataFunction = (_request, params) => {
  const place = placeBySlug(String(params?.slug));
  return place
    ? { title: `${place.label} — news & guides — ${SITE_NAME}`, description: place.description }
    : { title: `Not found — ${SITE_NAME}` };
};

export default function PlaceScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const place = placeBySlug(String(slug));
  if (!place) return <NotFound />;
  return (
    <StoryListScreen
      key={place.slug}
      title={place.label}
      en={place.en}
      description={place.description}
      load={(p) => getPlaceStories(place.slug, p)}
    />
  );
}
