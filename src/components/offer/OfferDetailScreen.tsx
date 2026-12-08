import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getOffer } from '@/api/client';
import type { OfferDetail } from '@/api/types';
import { PressableScale } from '@/components/common/PressableScale';
import { colors, fonts, layout } from '@/theme/tokens';

// Figma frame 2 (412 × 916). Measurements are in pt from the 1.8× reference capture.
const HEADER_H = 134; // gradient band height (includes the status-bar area)
const LOGO = 104;
const LOGO_TOP = 82;
const GREEN = '#04D566';
const PURPLE = '#9661FC';
const TEXT = '#221E16';
const MUTED = '#5E5C58';
const LINK = '#0163BE';

const goSoon = (title: string) => router.push({ pathname: '/coming-soon', params: { title } });

/** Interpolates two hex colours (t 0..1). */
function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(',')})`;
}

/** Figma uses a green→purple gradient fill on this text; colour each word along the gradient (works on every platform without masked views). */
function GradientWords({ text, style }: { text: string; style: object }) {
  const words = text.split(' ');
  return (
    <Text style={style}>
      {words.map((w, i) => (
        <Text key={i} style={{ color: mix(GREEN, PURPLE, words.length === 1 ? 0 : i / (words.length - 1)) }}>
          {w}{i < words.length - 1 ? ' ' : ''}
        </Text>
      ))}
    </Text>
  );
}

export function OfferDetailScreen({ id }: { id: string }) {
  const insets = useSafeAreaInsets();
  const [offer, setOffer] = useState<OfferDetail | null>(null);

  useEffect(() => {
    let alive = true;
    getOffer(id).then((o) => alive && setOffer(o));
    return () => { alive = false; };
  }, [id]);

  if (!offer) {
    return <View style={[styles.root, styles.center]}><ActivityIndicator color={colors.textSecondary} /></View>;
  }

  return (
    <View style={styles.root}>
      <View style={styles.column}>
        <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
          {/* Gradient header */}
          <LinearGradient
            colors={['#FECD4F', '#F99C4D', '#F46A4A']}
            locations={[0, 0.5, 1]}
            start={{ x: 0, y: 0.35 }}
            end={{ x: 1, y: 0.65 }}
            style={[styles.header, { height: HEADER_H + Math.max(0, insets.top - 44) }]}
          />

          {/* Back button floats over the gradient */}
          <PressableScale
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
            style={[styles.back, { top: insets.top + 8 }]}
            scaleTo={0.9}
            accessibilityLabel="Back"
          >
            <Ionicons name="chevron-back" size={22} color={TEXT} />
          </PressableScale>

          {/* Logo */}
          <Animated.View entering={ZoomIn.springify().damping(14)} style={[styles.logoWrap, { top: LOGO_TOP + Math.max(0, insets.top - 44) }]}>
            {offer.logo ? (
              <Image source={offer.logo} style={styles.logo} />
            ) : (
              <View style={[styles.logo, styles.logoFallback, { backgroundColor: offer.logoFallback?.bg ?? '#E60012' }]}>
                <View style={styles.fallbackPill}><Text style={styles.fallbackText} numberOfLines={1}>{offer.logoFallback?.text ?? offer.brand}</Text></View>
              </View>
            )}
          </Animated.View>

          <View style={{ height: LOGO_TOP + LOGO - HEADER_H + 14 }} />

          {/* Brand block */}
          <Animated.View entering={FadeInDown.delay(60).duration(380)} style={styles.centerBlock}>
            <Text style={styles.brand}>{offer.brand}</Text>
            <Text style={styles.category}>{offer.category}</Text>
            <Text style={styles.tags}>{offer.tags}</Text>
            <View style={styles.chips}>
              {offer.channels.map((c) => (
                <PressableScale key={c} style={styles.chip} onPress={() => goSoon(c === 'Online' ? 'Shop online' : 'Find a store')} accessibilityLabel={c}>
                  <Ionicons name={c === 'Online' ? 'globe-sharp' : 'location-sharp'} size={14} color={TEXT} />
                  <Text style={styles.chipText}>{c}</Text>
                </PressableScale>
              ))}
            </View>

            <Text style={styles.offerTitle}>{offer.title}</Text>
            <Text style={styles.summary}>{offer.summary}</Text>
          </Animated.View>

          {/* Activation card with gradient border */}
          <Animated.View entering={FadeInDown.delay(140).duration(420)}>
            <LinearGradient colors={[GREEN, PURPLE]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={styles.activationBorder}>
              <View style={styles.activationInner}>
                <GradientWords text={offer.activation.message} style={styles.activationText} />
                <PressableScale onPress={() => goSoon('Your AMEX card')} accessibilityLabel="Your AMEX card" scaleTo={0.95}>
                  <Image source={offer.activation.card} style={styles.card} />
                </PressableScale>
                {offer.activation.activated && (
                  <Animated.View entering={FadeIn.delay(420)} style={styles.activatedRow}>
                    <MaterialCommunityIcons name="check-decagram" size={15} color={LINK} />
                    <Text style={styles.activatedText}>Activated</Text>
                  </Animated.View>
                )}
              </View>
            </LinearGradient>
          </Animated.View>

          <View style={styles.endsRow}>
            <Ionicons name="timer-outline" size={14} color={TEXT} />
            <Text style={styles.endsText}>{offer.endsOn}</Text>
          </View>

          {/* Terms */}
          <Animated.View entering={FadeInDown.delay(220).duration(420)} style={styles.terms}>
            <Text style={styles.termsTitle}>Terms & Details</Text>
            <Text style={styles.termsBody}>
              {offer.terms}{' '}
              <Text style={styles.learnMore} onPress={() => goSoon('Offer terms')} accessibilityRole="link">{offer.termsLinkLabel}</Text>
            </Text>

            <View style={styles.footer}>
              <View style={styles.links}>
                {offer.links.map((l) => (
                  <PressableScale key={l.id} onPress={() => goSoon(l.label)} accessibilityRole="link" accessibilityLabel={l.label} scaleTo={0.98}>
                    <Text style={styles.link}>{l.label}</Text>
                  </PressableScale>
                ))}
              </View>
              <View style={styles.nextBest}>
                <Text style={styles.nextBestTitle}>Next Best Cards</Text>
                <View style={styles.nextBestRow}>
                  {offer.nextBestCards.map((c) => (
                    <PressableScale key={c.id} style={styles.nextBestItem} onPress={() => goSoon('Card details')} accessibilityLabel={`Card earning ${c.rate}`}>
                      <Image source={c.card} style={styles.smallCard} />
                      <Text style={styles.rate}>{c.rate}</Text>
                    </PressableScale>
                  ))}
                </View>
              </View>
            </View>
          </Animated.View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Platform.OS === 'web' ? '#E4E6E5' : colors.white, alignItems: 'center' },
  center: { justifyContent: 'center' },
  column: {
    flex: 1, width: '100%', maxWidth: layout.screenWidth, backgroundColor: colors.white, overflow: 'hidden',
    ...(Platform.OS === 'web' ? { boxShadow: '0 0 0 1px rgba(0,0,0,0.04), 0 12px 40px rgba(0,0,0,0.10)' } : null),
  },
  header: { width: '100%' },
  back: {
    position: 'absolute', left: 12, width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.55)', alignItems: 'center', justifyContent: 'center', zIndex: 5,
  },
  logoWrap: { position: 'absolute', alignSelf: 'center', left: (layout.screenWidth - LOGO) / 2, zIndex: 4 },
  logo: { width: LOGO, height: LOGO, borderRadius: LOGO / 2 },
  logoFallback: { alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#D7D7D7' },
  fallbackPill: { borderWidth: 2, borderColor: '#FFFFFF', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2, maxWidth: 88 },
  fallbackText: { fontFamily: fonts.poppins.bold, fontSize: 13, color: '#FFFFFF' },

  centerBlock: { alignItems: 'center', paddingHorizontal: 24 },
  brand: { fontFamily: fonts.poppins.semibold, fontSize: 23, lineHeight: 30, color: TEXT, textAlign: 'center' },
  category: { marginTop: 4, fontFamily: fonts.inter.regular, fontSize: 14, lineHeight: 20, color: TEXT },
  tags: { marginTop: 2, fontFamily: fonts.inter.regular, fontSize: 14, lineHeight: 20, color: '#696969' },
  chips: { flexDirection: 'row', gap: 12, marginTop: 14 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, height: 29, paddingHorizontal: 22, borderRadius: 999,
    borderWidth: 1, borderColor: '#B2B2B2', backgroundColor: colors.white,
  },
  chipText: { fontFamily: fonts.poppins.regular, fontSize: 14, lineHeight: 18, color: TEXT },
  offerTitle: { marginTop: 18, fontFamily: fonts.poppins.regular, fontSize: 19, lineHeight: 26, color: TEXT, textAlign: 'center' },
  summary: { marginTop: 6, fontFamily: fonts.inter.regular, fontSize: 14, lineHeight: 17, color: MUTED, textAlign: 'center', maxWidth: 290 },

  activationBorder: { marginTop: 18, marginHorizontal: 46, borderRadius: 22, padding: 1 },
  activationInner: { borderRadius: 21, backgroundColor: colors.white, alignItems: 'center', paddingTop: 16, paddingBottom: 12, paddingHorizontal: 14 },
  activationText: { fontFamily: fonts.poppins.regular, fontSize: 14, lineHeight: 18, textAlign: 'center' },
  card: { width: 105, height: 65, borderRadius: 6, marginTop: 12 },
  activatedRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 9 },
  activatedText: { fontFamily: fonts.inter.semibold, fontSize: 14, color: LINK },

  endsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, marginTop: 17 },
  endsText: { fontFamily: fonts.inter.medium, fontSize: 13, color: TEXT },

  terms: { paddingHorizontal: 38, marginTop: 20 },
  termsTitle: { fontFamily: fonts.poppins.medium, fontSize: 19, lineHeight: 26, color: TEXT },
  termsBody: { marginTop: 8, fontFamily: fonts.inter.regular, fontSize: 14, lineHeight: 17, color: MUTED },
  learnMore: { fontFamily: fonts.inter.medium, color: LINK },

  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 24 },
  links: { gap: 8, paddingTop: 5 },
  link: { fontFamily: fonts.inter.regular, fontSize: 13, lineHeight: 16, color: LINK },
  nextBest: { alignItems: 'center', marginRight: -4 },
  nextBestTitle: { fontFamily: fonts.poppins.regular, fontSize: 14, lineHeight: 20, color: TEXT },
  nextBestRow: { flexDirection: 'row', gap: 11, marginTop: 6 },
  nextBestItem: { alignItems: 'center' },
  smallCard: { width: 51, height: 31, borderRadius: 3 },
  rate: { marginTop: 4, fontFamily: fonts.inter.regular, fontSize: 13, color: TEXT },
});
