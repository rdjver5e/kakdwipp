import { Pressable, ScrollView, View } from 'react-native';
import { Link, usePathname } from 'expo-router';
import { T } from './T';
import { dateLine } from '@/lib/format';
import { PLACES, SECTIONS } from '@/lib/sections';
import { colors, fonts } from '@/theme';
import { useContainer } from './hooks';

/** Desktop web header: masthead, section navigation and the dark place bar. Phones use the bottom tabs instead. */
export function SiteHeader() {
  const path = usePathname();
  const inner = useContainer();
  return (
    <View>
      <View style={{ ...inner, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16 }}>
        <Link href="/" asChild>
          <Pressable accessibilityRole="link" accessibilityLabel="Kakdwip — home" style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 14, height: 36, backgroundColor: colors.accent }} />
            <T style={{ fontFamily: fonts.sansHeavy, fontSize: 34, lineHeight: 46 }}>Kakdwip</T>
          </Pressable>
        </Link>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
          <T v="small" color={colors.ink2}>{dateLine()}</T>
          <Link href="/search" asChild>
            <Pressable accessibilityRole="link" style={{ borderWidth: 1.5, borderColor: colors.ink, paddingHorizontal: 14, paddingVertical: 6 }}>
              <T v="h3">Search</T>
            </Pressable>
          </Link>
        </View>
      </View>

      <View style={{ borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line }}>
        <View style={{ ...inner, flexDirection: 'row', flexWrap: 'wrap' }}>
          {SECTIONS.filter((s) => s.primary).map((s) => {
            const on = path === `/${s.slug}` || path.startsWith(`/${s.slug}/`);
            return (
              <Link key={s.slug} href={`/${s.slug}` as never} asChild>
                <Pressable accessibilityRole="link" style={{ paddingVertical: 12, paddingRight: 24, borderBottomWidth: 3, borderBottomColor: on ? colors.accent : 'transparent' }}>
                  <T v="h3" color={on ? colors.accent : colors.ink}>{s.label}</T>
                </Pressable>
              </Link>
            );
          })}
          <Link href="/sections" asChild>
            <Pressable accessibilityRole="link" style={{ paddingVertical: 12 }}>
              <T v="h3" color={colors.ink2}>More ▾</T>
            </Pressable>
          </Link>
        </View>
      </View>

      <View style={{ backgroundColor: colors.ink }}>
        {/* The container must live on a plain View here, not on contentContainerStyle: the scroll
            container is a ROW flex parent, where alignSelf:center would centre vertically and
            width/maxWidth would pin the strip to the left edge instead of centring it. */}
        <View style={inner}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 4 }}>
            <T v="kicker" color="#A9B4C0" style={{ marginRight: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Places</T>
            {PLACES.filter((p) => p.strip).map((p) => {
              const on = path === `/place/${p.slug}`;
              return (
                <Link key={p.slug} href={`/place/${p.slug}` as never} asChild>
                  <Pressable accessibilityRole="link" style={{ paddingVertical: 8, paddingHorizontal: 12, borderBottomWidth: 2, borderBottomColor: on ? '#7FB0E6' : 'transparent' }}>
                    <T v="small" color={colors.paper} style={{ fontFamily: fonts.sansMedium }}>{p.label}</T>
                  </Pressable>
                </Link>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </View>
  );
}
