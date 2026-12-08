import { useMemo, type ComponentType } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useImage } from 'expo-image';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import Svg, { Circle, Rect } from 'react-native-svg';
import { PressableScale } from '@/components/common/PressableScale';
import type { AppImage, BrandTileOffer } from '@/api/types';
import { colors, fonts, layout } from '@/theme/tokens';

// Measured from the reference (742px = 412pt, 1.8px per pt).
const CARD_W = 138;
const CARD_H = 150;
const GAP = 8;
const BAND_H = 60;
const TILE = 40;
const ASSET_SCALE = 1.8; // wordmark PNGs were cropped at reference scale
const BRAND_INK = '#000000'; // brand names/logos are pure black in the reference

type Props = { items: BrandTileOffer[]; onPressItem?: (item: BrandTileOffer) => void };

/** Horizontal, per-card snapping carousel of brand tiles (Popular Rewards / Recommended for you). */
export function BrandTileCarousel({ items, onPressItem }: Props) {
  const snapOffsets = useMemo(() => items.map((_, i) => i * (CARD_W + GAP)), [items]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      snapToOffsets={snapOffsets}
      snapToEnd
      decelerationRate="fast"
    >
      {items.map((item, i) => (
        <Animated.View key={item.id} entering={FadeInDown.delay(Math.min(i, 5) * 70).duration(420)}>
          <BrandTileCard
            item={item}
            onPress={() => (onPressItem ? onPressItem(item) : router.push(`/offer/${item.id}`))}
          />
        </Animated.View>
      ))}
    </ScrollView>
  );
}

function BrandTileCard({ item, onPress }: { item: BrandTileOffer; onPress: () => void }) {
  const Glyph = item.wordmark ? undefined : VECTOR_WORDMARKS[item.id];
  return (
    <PressableScale onPress={onPress} style={styles.card} accessibilityLabel={`${item.brand}, ${item.offer}`}>
      <View style={[styles.band, { backgroundColor: item.headerColor }]} />
      <View style={styles.tileShadow}>
        <View style={styles.tileFrame}>
          <Image source={item.tile} style={styles.tileImage} resizeMode="cover" />
        </View>
      </View>
      <View style={styles.nameRow}>
        {item.wordmark ? (
          <Wordmark source={item.wordmark} />
        ) : Glyph ? (
          <Glyph />
        ) : (
          <Text
            numberOfLines={1}
            ellipsizeMode="clip"
            style={item.nameStyle === 'spaced' ? styles.nameSpaced : styles.namePlain}
          >
            {item.nameText ?? item.brand}
          </Text>
        )}
      </View>
      <Text numberOfLines={1} style={styles.offer}>{item.offer}</Text>
    </PressableScale>
  );
}

/**
 * Wordmark PNGs render at their reference size (asset px / 1.8). Native resolves the size synchronously;
 * web has no Image.resolveAssetSource, so fall back to the decoded image's natural size.
 */
function Wordmark({ source }: { source: AppImage }) {
  const resolved = useMemo(() => Image.resolveAssetSource?.(source), [source]);
  const decoded = useImage(source);
  const w = resolved?.width || decoded?.width;
  const h = resolved?.height || decoded?.height;
  if (!w || !h) return null;
  return (
    <Animated.View entering={FadeIn.duration(200)}>
      <Image source={source} style={[styles.wordmark, { width: w / ASSET_SCALE, height: h / ASSET_SCALE }]} resizeMode="contain" />
    </Animated.View>
  );
}

/** alo's logotype (tall "l", round bowls) can't be reproduced with Poppins, so it is redrawn from the reference. */
function AloWordmark() {
  return (
    <Svg width={24} height={15.8} viewBox="0 0 24 15.8" style={styles.aloMark} accessibilityLabel="alo">
      <Circle cx={4.85} cy={10.95} r={3.75} stroke={BRAND_INK} strokeWidth={2.2} fill="none" />
      <Rect x={7.8} y={6.1} width={2.2} height={9.6} fill={BRAND_INK} />
      <Rect x={11.1} y={0} width={2.2} height={15.7} fill={BRAND_INK} />
      <Circle cx={18.95} cy={10.95} r={3.75} stroke={BRAND_INK} strokeWidth={2.2} fill="none" />
    </Svg>
  );
}

const VECTOR_WORDMARKS: Record<string, ComponentType> = { alo: AloWordmark };

const styles = StyleSheet.create({
  content: { paddingHorizontal: layout.gutter, gap: GAP },
  card: {
    width: CARD_W,
    height: CARD_H,
    borderRadius: 12,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  band: { position: 'absolute', left: 0, top: 0, right: 0, height: BAND_H },
  tileShadow: {
    position: 'absolute',
    left: 9,
    top: 33,
    width: TILE,
    height: TILE,
    borderRadius: 8,
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  tileFrame: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.white,
    overflow: 'hidden',
  },
  tileImage: { width: '100%', height: '100%' },
  nameRow: {
    position: 'absolute',
    left: 9,
    right: 0,
    top: 77,
    height: 22,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  wordmark: { marginLeft: -1 },
  aloMark: { marginLeft: 0.9 },
  namePlain: {
    fontFamily: fonts.poppins.semibold,
    fontSize: 19,
    lineHeight: 22,
    color: BRAND_INK,
  },
  nameSpaced: {
    fontFamily: fonts.poppins.semibold,
    fontSize: 13,
    lineHeight: 22,
    letterSpacing: 2.4,
    flexShrink: 0, // let it run past the card edge and be clipped, like the reference
    color: BRAND_INK,
  },
  offer: {
    position: 'absolute',
    left: 9,
    right: 4,
    top: 99,
    fontFamily: fonts.poppins.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.teal,
  },
});
