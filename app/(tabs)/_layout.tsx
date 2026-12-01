import { Platform } from 'react-native';
import { Tabs, type TabsScreenOptions } from 'expo-router/js-tabs';
import { useLayout } from '@/components/hooks';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '@/theme';

type Icon = React.ComponentProps<typeof Ionicons>['name'];
const tab = (title: string, icon: Icon, iconOn: Icon): TabsScreenOptions => ({
  title,
  tabBarIcon: ({ focused, color, size }) => (
    <Ionicons name={focused ? iconOn : icon} size={size} color={typeof color === 'number' ? undefined : (color ?? undefined)} />
  ),
});

export default function TabsLayout() {
  const { wide } = useLayout();
  const hideBar = Platform.OS === 'web' && wide; // desktop web uses the top header instead
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.ink2,
        tabBarLabelStyle: { fontFamily: fonts.sansMedium, fontSize: 12 },
        tabBarStyle: hideBar ? { display: 'none' } : { backgroundColor: colors.card, borderTopColor: colors.line },
      }}
    >
      <Tabs.Screen name="index" options={tab('Today', 'newspaper-outline', 'newspaper')} />
      <Tabs.Screen name="places" options={tab('Places', 'location-outline', 'location')} />
      <Tabs.Screen name="sections" options={tab('Sections', 'grid-outline', 'grid')} />
      <Tabs.Screen name="search" options={tab('Search', 'search-outline', 'search')} />
    </Tabs>
  );
}
