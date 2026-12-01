import type { GenerateMetadataFunction } from 'expo-router/server';
import { TextPage, todo } from '@/components/TextPage';
import { SITE_NAME } from '@/lib/config';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: `Terms of use — ${SITE_NAME}`,
  description: 'Terms for using the Kakdwip website and app.',
});

// Placeholder structure only. Have a qualified person write and review the real terms before launch.
export default function Terms() {
  return (
    <TextPage
      title="Terms of use"
      intro={todo('Last updated date')}
      sections={[
        { heading: 'Using the site', paragraphs: [todo('What readers may and may not do')] },
        { heading: 'Our content', paragraphs: [todo('Copyright, how readers may share or quote stories, and how to ask permission')] },
        { heading: 'Content you send us', paragraphs: [todo('Rights you need from people who send photos, video or tips')] },
        { heading: 'Links to other sites', paragraphs: [todo('Responsibility for third-party links and embeds')] },
        { heading: 'Changes and contact', paragraphs: [todo('How changes are announced, and who to contact')] },
      ]}
    />
  );
}
