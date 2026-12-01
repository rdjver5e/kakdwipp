import { Platform } from 'react-native';

export const colors = {
  paper: '#F3F0E8',
  paper2: '#E8E3D6',
  card: '#FBFAF6',
  ink: '#101820',
  ink2: '#4A5561',
  line: '#CDC6B5',
  accent: '#124E8A',
  accentSoft: '#DCE7F2',
  white: '#FFFFFF',
};

/** Font family names come from @expo-google-fonts (loaded in app/_layout.tsx). */
export const fonts = {
  sans: 'AnekBangla_400Regular',
  sansMedium: 'AnekBangla_500Medium',
  sansBold: 'AnekBangla_700Bold',
  sansHeavy: 'AnekBangla_800ExtraBold',
  serif: 'NotoSerifBengali_400Regular',
  serifBold: 'NotoSerifBengali_700Bold',
};

// Bengali needs generous line height or the matras collide.
export const type = {
  display: { fontFamily: fonts.sansHeavy, fontSize: 30, lineHeight: 42 },
  h1: { fontFamily: fonts.sansBold, fontSize: 24, lineHeight: 34 },
  h2: { fontFamily: fonts.sansBold, fontSize: 19, lineHeight: 28 },
  h3: { fontFamily: fonts.sansBold, fontSize: 16, lineHeight: 24 },
  body: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 24 },
  small: { fontFamily: fonts.sans, fontSize: 13, lineHeight: 20 },
  kicker: { fontFamily: fonts.sansBold, fontSize: 12, lineHeight: 18, letterSpacing: 0.3 },
  read: { fontFamily: fonts.serif, fontSize: 18, lineHeight: 32 },
  readBold: { fontFamily: fonts.serifBold, fontSize: 20, lineHeight: 32 },
} as const;

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 40 };
export const MAX_W = 1120;
export const READ_W = 680;
export const isWeb = Platform.OS === 'web';
