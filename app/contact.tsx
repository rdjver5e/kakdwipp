import { Pressable, View } from 'react-native';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { TextPage, todo } from '@/components/TextPage';
import { T } from '@/components/T';
import { openUrl } from '@/components/Bits';
import { SITE_NAME, SOCIAL } from '@/lib/config';
import { colors } from '@/theme';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: `Contact & tips — ${SITE_NAME}`,
  description: 'Send news, photos or a correction, or get in touch with the Kakdwip team.',
});

const TIP_URL = process.env.EXPO_PUBLIC_TIP_URL;
const MAIL = process.env.EXPO_PUBLIC_CONTACT_EMAIL;

export default function Contact() {
  return (
    <TextPage
      title="Contact & tips"
      intro="News, photos, corrections or questions: this is where to reach us."
      sections={[
        {
          heading: 'Send a tip',
          paragraphs: ['Something happening in your area? Send what you have. We check before we publish.'],
          bullets: [
            'What happened, where and when (place name and landmark help).',
            'Photos or video taken by you. Tell us you are happy for us to use them.',
            'A phone number we can call to confirm details. We will not publish it.',
            'Your name, or tell us if you want it kept out.',
          ],
        },
      ]}
    >
      <View style={{ gap: 10 }}>
        {TIP_URL ? (
          <Pressable accessibilityRole="link" onPress={() => openUrl(TIP_URL)} style={{ backgroundColor: colors.accent, paddingVertical: 12, paddingHorizontal: 20, alignSelf: 'flex-start' }}>
            <T v="h3" color={colors.white}>Send news or photos</T>
          </Pressable>
        ) : (
          <T color={colors.ink2}>{todo('WhatsApp number or form link: set EXPO_PUBLIC_TIP_URL')}</T>
        )}
        {MAIL ? (
          <Pressable accessibilityRole="link" onPress={() => openUrl(`mailto:${MAIL}`)}><T color={colors.accent}>{MAIL}</T></Pressable>
        ) : (
          <T color={colors.ink2}>{todo('Email address: set EXPO_PUBLIC_CONTACT_EMAIL')}</T>
        )}
        <T color={colors.ink2}>{todo('Phone number and office address, if you want them shown')}</T>
        <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap', marginTop: 6 }}>
          {([['Facebook', SOCIAL.facebook], ['Instagram', SOCIAL.instagram], ['YouTube', SOCIAL.youtube]] as const).map(([n, u]) => (
            <Pressable key={n} accessibilityRole="link" onPress={() => openUrl(u)}><T color={colors.accent}>{n}</T></Pressable>
          ))}
        </View>
      </View>
    </TextPage>
  );
}
