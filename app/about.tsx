import { Pressable, View } from 'react-native';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { Screen } from '@/components/Screen';
import { T } from '@/components/T';
import { BackBar, openUrl } from '@/components/Bits';
import { useDocTitle } from '@/components/hooks';
import { SITE_NAME, SOCIAL, TIP_EMAIL } from '@/lib/config';
import { colors, space } from '@/theme';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: `About us — ${SITE_NAME}`,
  description: 'About Kakdwip, our editorial policy and how to reach us.',
});

const todo = (t: string) => `[YOUR TEXT — ${t}]`;
const TIP_URL = process.env.EXPO_PUBLIC_TIP_URL;
const MAIL = process.env.EXPO_PUBLIC_CONTACT_EMAIL;

export default function About() {
  useDocTitle(`About us — ${SITE_NAME}`);
  return (
    <Screen narrow={780}>
      <BackBar />
      <T v="display" accessibilityRole="header">About us</T>
      <View style={{ gap: space.md, marginTop: space.md }}>
        <T v="read">{todo('Editor: write who runs this publication, when it started and why. No history or numbers have been invented in this design.')}</T>
        <T v="h1">What we cover</T>
        <T v="read">{todo('Which places and topics we cover')}</T>
        <T v="h1">Editorial policy & corrections</T>
        <T v="read">{todo('How we verify, credit sources and correct mistakes')}</T>
        <T v="h1">Send a tip & contact</T>
        {TIP_URL ? (
          <Pressable accessibilityRole="link" onPress={() => openUrl(TIP_URL)}><T color={colors.accent}>Send news or photos</T></Pressable>
        ) : (
          <T color={colors.ink2}>{todo('WhatsApp link or form: set EXPO_PUBLIC_TIP_URL')}</T>
        )}
        {MAIL ? (
          <Pressable accessibilityRole="link" onPress={() => openUrl(`mailto:${MAIL}`)}><T color={colors.accent}>{MAIL}</T></Pressable>
        ) : (
          <T color={colors.ink2}>{todo(`Email: set EXPO_PUBLIC_CONTACT_EMAIL (now ${TIP_EMAIL})`)}</T>
        )}
        <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
          {([['Facebook', SOCIAL.facebook], ['Instagram', SOCIAL.instagram], ['YouTube', SOCIAL.youtube]] as const).map(([n, u]) => (
            <Pressable key={n} accessibilityRole="link" onPress={() => openUrl(u)}><T color={colors.accent}>{n}</T></Pressable>
          ))}
        </View>
      </View>
    </Screen>
  );
}
