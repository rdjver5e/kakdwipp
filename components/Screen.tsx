import { Platform, ScrollView, View, type ScrollViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, MAX_W, space } from '@/theme';
import { useLayout } from './hooks';
import { SiteHeader } from './SiteHeader';
import { Footer } from './Footer';

const isWeb = Platform.OS === 'web';

/**
 * Page shell: paper background, safe area, centred content column on wide screens.
 * On the web it also adds the site footer, and the desktop header when the window is wide.
 */
/** Centred content column. Use inside a `bare` Screen so a section can have a full-width background. */
export function Wrap({ children, style }: { children: React.ReactNode; style?: object }) {
  const { wide } = useLayout();
  return (
    <View style={{ width: '100%', maxWidth: MAX_W, alignSelf: 'center', paddingHorizontal: wide ? space.lg : space.md, ...style }}>
      {children}
    </View>
  );
}

export function Screen({ children, narrow, bare, ...rest }: ScrollViewProps & { narrow?: number; bare?: boolean }) {
  const { wide } = useLayout();
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.paper }}>
      <ScrollView {...rest} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={isWeb}>
        {isWeb && wide ? <SiteHeader /> : null}
        {bare ? (
          <View style={{ flex: 1 }}>{children}</View>
        ) : (
          <View style={{ flex: 1, width: '100%', maxWidth: narrow ?? MAX_W, alignSelf: 'center', paddingHorizontal: wide ? space.lg : space.md, paddingBottom: space.xl }}>
            {children}
          </View>
        )}
        {isWeb ? <Footer /> : null}
      </ScrollView>
    </SafeAreaView>
  );
}
