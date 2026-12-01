import { View, type ViewStyle, type StyleProp } from 'react-native';
import { Image } from 'expo-image';
import { colors } from '@/theme';
import { T } from './T';
import type { Cover } from '@/lib/types';

/** Real photo when `src` exists, otherwise a clearly labelled placeholder. */
export function Photo({ cover, ratio = 16 / 10, style }: { cover?: Cover; ratio?: number; style?: StyleProp<ViewStyle> }) {
  if (cover?.src) {
    return (
      <Image
        source={{ uri: cover.src }}
        accessibilityLabel={cover.alt}
        contentFit="cover"
        transition={150}
        style={[{ width: '100%', aspectRatio: ratio, backgroundColor: colors.paper2 }, style as object]}
      />
    );
  }
  return (
    <View
      accessibilityLabel={cover?.alt ?? 'Photo'}
      // Label sits in the corner so a centred overlay (e.g. a play button) never lands on it.
      style={[{ width: '100%', aspectRatio: ratio, backgroundColor: colors.paper2, alignItems: 'flex-start', justifyContent: 'flex-start', padding: 6 }, style]}
    >
      <T v="kicker" color={colors.ink2}>Photo coming</T>
    </View>
  );
}
