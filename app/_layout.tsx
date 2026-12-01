import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  AnekBangla_400Regular,
  AnekBangla_500Medium,
  AnekBangla_700Bold,
  AnekBangla_800ExtraBold,
} from '@expo-google-fonts/anek-bangla';
import { NotoSerifBengali_400Regular, NotoSerifBengali_700Bold } from '@expo-google-fonts/noto-serif-bengali';
import { colors } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [loaded, error] = useFonts({
    AnekBangla_400Regular,
    AnekBangla_500Medium,
    AnekBangla_700Bold,
    AnekBangla_800ExtraBold,
    NotoSerifBengali_400Regular,
    NotoSerifBengali_700Bold,
  });

  useEffect(() => {
    // Hide the splash even if a font fails, so the app never hangs on a blank screen.
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.paper } }} />
    </SafeAreaProvider>
  );
}
