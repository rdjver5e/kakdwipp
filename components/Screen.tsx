import { Platform, ScrollView, View, type ScrollViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, space } from '@/theme';
import { useContainer, useLayout } from './hooks';
import { SiteHeader } from './SiteHeader';
import { Footer } from './Footer';

const isWeb = Platform.OS === 'web';

/**
 * Page shell: paper background, safe area, centred content column on wide screens.
 * On the web it also adds the site footer, and the desktop header when the window is wide.
 */
/** Centred content column. Use inside a `bare` Screen so a section can have a full-width background. */
export function Wrap({ children, style }: { children: React.ReactNode; style?: object }) {
  const box = useContainer();
  return <View style={{ ...box, ...style }}>{children}</View>;
}

export function Screen({ children, narrow, bare, contentContainerStyle, ...rest }: ScrollViewProps & { narrow?: number; bare?: boolean }) {
  const { wide } = useLayout();
  const box = useContainer();
  // The bottom tab bar is absolutely positioned over the scroll view; leave room so the
  // last block (the footer) is not trapped underneath it.
  const showTabs = !(Platform.OS === 'web' && wide);
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.paper }}>
      <ScrollView
        {...rest}
        contentContainerStyle={[{ flexGrow: 1, paddingBottom: showTabs ? 56 : 0 }, contentContainerStyle]}
        showsVerticalScrollIndicator={isWeb}
      >
        {isWeb && wide ? <SiteHeader /> : null}
        {bare ? (
          <View style={{ flex: 1 }}>{children}</View>
        ) : (
          <View style={{ flex: 1, ...box, maxWidth: narrow ?? box.maxWidth, paddingBottom: space.xl }}>
            {children}
          </View>
        )}
        {isWeb ? <Footer /> : null}
      </ScrollView>
    </SafeAreaView>
  );
}
