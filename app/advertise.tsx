import type { GenerateMetadataFunction } from 'expo-router/server';
import { TextPage, todo } from '@/components/TextPage';
import { SITE_NAME } from '@/lib/config';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: `Advertise — ${SITE_NAME}`,
  description: 'Advertise on Kakdwip and reach readers in Kakdwip and nearby areas.',
});

// No audience numbers or prices are invented here. Add real ones when you have them.
export default function Advertise() {
  return (
    <TextPage
      title="Advertise"
      intro="Reach readers in Kakdwip and the nearby areas."
      sections={[
        { heading: 'Who reads Kakdwip', paragraphs: [todo('Real audience numbers and places, once you have analytics. Do not publish figures you cannot show')] },
        { heading: 'Ways to advertise', paragraphs: [todo('Banner, sponsored story, newsletter or video. Say what each includes')] },
        { heading: 'Our rules', paragraphs: [todo('How sponsored content is labelled and what you will not accept')] },
        { heading: 'Rates and contact', paragraphs: [todo('Rate card or "ask for rates", plus the email or phone to contact')] },
      ]}
    />
  );
}
