import { useState } from 'react';
import { Platform, Pressable, Share, View } from 'react-native';
import { T } from './T';
import { openUrl } from './Bits';
import { colors } from '@/theme';

/** WhatsApp / Facebook / X links plus native share (phones) or copy-link (web). */
export function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    ['WhatsApp', `https://wa.me/?text=${enc(`${title} ${url}`)}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`],
    ['X', `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`],
  ] as const;

  const main = async () => {
    if (Platform.OS === 'web') {
      const nav = typeof navigator !== 'undefined' ? navigator : undefined;
      try {
        if (nav?.share) await nav.share({ title, url });
        else {
          await nav?.clipboard?.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      } catch {
        /* user cancelled */
      }
    } else {
      Share.share({ message: `${title}\n${url}`, url }).catch(() => {});
    }
  };

  const chip = { borderWidth: 1, borderColor: colors.accent, paddingHorizontal: 14, minHeight: 40, justifyContent: 'center' as const };
  return (
    <View accessibilityLabel="Share" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {links.map(([n, u]) => (
        <Pressable key={n} accessibilityRole="link" onPress={() => openUrl(u)} style={chip}>
          <T v="small" color={colors.accent} style={{ fontFamily: 'AnekBangla_700Bold' }}>{n}</T>
        </Pressable>
      ))}
      <Pressable accessibilityRole="button" onPress={main} style={{ ...chip, backgroundColor: colors.accent }}>
        <T v="small" color={colors.white} style={{ fontFamily: 'AnekBangla_700Bold' }}>{copied ? 'Link copied' : Platform.OS === 'web' ? 'Copy link' : 'Share'}</T>
      </Pressable>
    </View>
  );
}
