import { Pressable, View } from 'react-native';
import { Link } from 'expo-router';
import { T } from './T';
import { openUrl } from './Bits';
import { useLayout } from './hooks';
import { PLACES, SECTIONS } from '@/lib/sections';
import { SOCIAL, SHOW_SAMPLE } from '@/lib/config';
import { colors, MAX_W, space } from '@/theme';

const onDark = '#A9B4C0';
const rule = '#33404D';

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href as never} asChild>
      <Pressable accessibilityRole="link" style={{ minHeight: 34, justifyContent: 'center' }}>
        <T color={colors.paper}>{label}</T>
      </Pressable>
    </Link>
  );
}

function Col({ title, children, style }: { title: string; children: React.ReactNode; style?: object }) {
  return (
    <View style={style}>
      <T v="kicker" color={onDark} style={{ textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>{title}</T>
      {children}
    </View>
  );
}

/** Site footer, shown on the web build only. */
export function Footer() {
  const { wide } = useLayout();
  return (
    <View style={{ backgroundColor: colors.ink, marginTop: space.xl }}>
      <View style={{ width: '100%', maxWidth: MAX_W, alignSelf: 'center', paddingHorizontal: wide ? space.lg : space.md, paddingTop: wide ? 56 : 40, paddingBottom: 24 }}>
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 48 : 28 }}>
          <View style={{ flex: wide ? 1.7 : undefined, gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ width: 12, height: 32, backgroundColor: '#7FB0E6' }} />
              <T style={{ fontFamily: 'AnekBangla_800ExtraBold', fontSize: 30, lineHeight: 40 }} color={colors.paper}>Kakdwip</T>
            </View>
            <T color={onDark} style={{ maxWidth: 380 }}>Local news, people and culture from Kakdwip and around. [Editor to write the final description]</T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
              {([['Facebook', SOCIAL.facebook], ['Instagram', SOCIAL.instagram], ['YouTube', SOCIAL.youtube]] as const).map(([n, u]) => (
                <Pressable key={n} accessibilityRole="link" onPress={() => openUrl(u)} style={{ borderWidth: 1, borderColor: rule, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 }}>
                  <T v="small" color={colors.paper}>{n}</T>
                </Pressable>
              ))}
            </View>
          </View>

          <Col title="Sections" style={{ flex: wide ? 1.5 : undefined }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {SECTIONS.map((s) => (
                <View key={s.slug} style={{ width: '50%' }}><FooterLink href={`/${s.slug}`} label={s.label} /></View>
              ))}
            </View>
          </Col>

          <View style={{ flex: wide ? 2 : undefined, flexDirection: 'row', gap: 24 }}>
            <Col title="Places" style={{ flex: 1 }}>
              {PLACES.filter((p) => p.strip).map((p) => <FooterLink key={p.slug} href={`/place/${p.slug}`} label={p.label} />)}
            </Col>
            <Col title="About" style={{ flex: 1 }}>
              <FooterLink href="/about" label="About us" />
              <FooterLink href="/contact" label="Contact & tips" />
              <FooterLink href="/editorial-policy" label="Editorial policy" />
              <FooterLink href="/corrections" label="Corrections" />
              <FooterLink href="/archive" label="Archive" />
              <FooterLink href="/advertise" label="Advertise" />
            </Col>
          </View>
        </View>

        <View style={{ borderTopWidth: 1, borderTopColor: rule, marginTop: 32, paddingTop: 18, flexDirection: wide ? 'row' : 'column', justifyContent: 'space-between', gap: 6 }}>
          <T v="small" color={onDark}>© {new Date().getFullYear()} Kakdwip{SHOW_SAMPLE ? ' · Sample content, for design preview only' : ''}</T>
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <Link href="/privacy" asChild><Pressable accessibilityRole="link"><T v="small" color={onDark}>Privacy policy</T></Pressable></Link>
            <Link href="/terms" asChild><Pressable accessibilityRole="link"><T v="small" color={onDark}>Terms of use</T></Pressable></Link>
          </View>
        </View>
      </View>
    </View>
  );
}
