import type { GenerateMetadataFunction } from 'expo-router/server';
import { TextPage, todo } from '@/components/TextPage';
import { SITE_NAME } from '@/lib/config';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: `Privacy policy — ${SITE_NAME}`,
  description: 'How Kakdwip handles information about its readers.',
});

// Placeholder structure only. Have a qualified person write and review the real policy before launch.
export default function Privacy() {
  return (
    <TextPage
      title="Privacy policy"
      intro={todo('Last updated date')}
      sections={[
        { heading: 'What we collect', paragraphs: [todo('List exactly what the site and app collect: for example tips you send, analytics, cookies. Only list what is true')] },
        { heading: 'How we use it', paragraphs: [todo('Why each item is collected and who can see it')] },
        { heading: 'Services we use', paragraphs: [todo('Hosting, analytics, YouTube and social embeds, advertising, if any')] },
        { heading: 'Your choices', paragraphs: [todo('How to ask for your information to be deleted or corrected, and who to contact')] },
        { heading: 'Contact', paragraphs: [todo('Name and email for privacy questions')] },
      ]}
    />
  );
}
