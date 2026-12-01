import type { GenerateMetadataFunction } from 'expo-router/server';
import { TextPage, todo } from '@/components/TextPage';
import { SITE_NAME } from '@/lib/config';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: `Editorial policy — ${SITE_NAME}`,
  description: 'How Kakdwip verifies stories, credits sources and handles corrections.',
});

// The editor decides the real policy. Headings below are a suggested structure only.
export default function EditorialPolicy() {
  return (
    <TextPage
      title="Editorial policy"
      intro="How we decide what to publish, and how we keep it accurate."
      sections={[
        { heading: 'What we publish', paragraphs: [todo('Which places and topics we cover, and what we do not publish')] },
        { heading: 'How we verify', paragraphs: [todo('How a tip becomes a story: who checks it, how many sources, when we call the people involved')] },
        { heading: 'Crediting sources and photos', paragraphs: [todo('How agency copy, reader photos and other outlets are credited')] },
        { heading: 'Opinion and sponsored content', paragraphs: [todo('How opinion pieces and any paid content are labelled and kept apart from news')] },
        { heading: 'Mistakes and corrections', paragraphs: [todo('How readers report an error and how we fix and mark it. Link to the Corrections page')] },
        { heading: 'Who is responsible', paragraphs: [todo('Name and role of the editor and how to reach them')] },
      ]}
    />
  );
}
