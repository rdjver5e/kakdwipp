import { useLocalSearchParams } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { StoryListScreen } from '@/components/StoryListScreen';
import { NotFound } from '@/components/NotFound';
import { getArchive, getMonthStories } from '@/lib/content';
import { monthName } from '@/lib/format';
import { SITE_NAME } from '@/lib/config';

export function generateStaticParams() {
  return getArchive().map((m) => ({ year: String(m.year), month: String(m.month) }));
}

const label = (y: number, m: number) => `${monthName(m)} ${y}`;

export const generateMetadata: GenerateMetadataFunction = (_request, params) => {
  const y = Number(params?.year), m = Number(params?.month);
  return m >= 1 && m <= 12 ? { title: `${label(y, m)} — ${SITE_NAME}`, description: `Stories published in ${label(y, m)}.` } : { title: `Not found — ${SITE_NAME}` };
};

export default function ArchiveMonth() {
  const { year, month } = useLocalSearchParams<{ year: string; month: string }>();
  const y = Number(year), m = Number(month);
  if (!Number.isInteger(y) || !(m >= 1 && m <= 12)) return <NotFound />;
  return <StoryListScreen key={`${y}-${m}`} title={label(y, m)} en="Archive" load={(p) => getMonthStories(y, m, p)} />;
}
