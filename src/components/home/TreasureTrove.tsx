import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';

import type { TreasureBenefit } from '@/api/types';
import { PressableScale } from '@/components/common/PressableScale';
import { colors, fonts, layout, radius } from '@/theme/tokens';

const COLUMN_GAP = 10;
const ROW_GAP = 16;
const CARD_WIDTH = (layout.screenWidth - layout.gutter * 2 - COLUMN_GAP) / 2; // 185
const BANNER_HEIGHT = 76;
const BODY_HEIGHT = 78;
const STRIP_HEIGHT = 55;

type Props = { items: TreasureBenefit[]; onPressItem?: (item: TreasureBenefit) => void };

/** 2-column grid of card-linked benefits (header is rendered by the screen). */
export function TreasureTrove({ items, onPressItem }: Props) {
  return (
    <View style={styles.grid}>
      {items.map((item, index) => (
        <Animated.View key={item.id} entering={FadeInDown.delay(60 * index).duration(380)}>
          <TreasureCard item={item} onPress={onPressItem ?? openBenefit} />
        </Animated.View>
      ))}
    </View>
  );
}

const openBenefit = (item: TreasureBenefit) =>
  router.push({ pathname: '/coming-soon', params: { title: item.title } });

function TreasureCard({ item, onPress }: { item: TreasureBenefit; onPress?: (item: TreasureBenefit) => void }) {
  return (
    <PressableScale
      style={styles.card}
      scaleTo={0.96}
      onPress={() => onPress?.(item)}
      accessibilityLabel={`${item.category}, ${item.title}. ${item.description}`}
    >
      <View style={styles.banner}>
        <Image source={item.banner} style={StyleSheet.absoluteFill} contentFit="cover" transition={150} />
      </View>
      <View style={styles.body}>
        <Text style={[styles.category, { color: item.categoryColor }]} numberOfLines={1}>
          {item.category}
        </Text>
        <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.88}>
          {item.title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
      <View style={styles.strip}>
        <Image source={item.card} style={styles.stripImage} contentFit="cover" contentPosition="top" transition={150} />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: layout.gutter,
    columnGap: COLUMN_GAP,
    rowGap: ROW_GAP,
  },
  card: {
    width: CARD_WIDTH,
    height: BANNER_HEIGHT + BODY_HEIGHT + STRIP_HEIGHT, // 209
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.md,
    borderTopRightRadius: radius.md,
  },
  banner: {
    height: BANNER_HEIGHT,
    borderTopLeftRadius: radius.md,
    borderTopRightRadius: radius.md,
    overflow: 'hidden',
  },
  body: {
    height: BODY_HEIGHT,
    paddingTop: 7,
    paddingLeft: 12,
    // Figma lets the longest lines ("airports using face verification.") run to the card edge.
    paddingRight: 0,
  },
  category: {
    fontFamily: fonts.inter.medium,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.3,
  },
  title: {
    fontFamily: fonts.inter.semibold,
    fontSize: 15,
    lineHeight: 18,
    color: colors.heading,
  },
  description: {
    marginTop: 1,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    lineHeight: 15,
    color: colors.textMuted,
  },
  strip: {
    height: STRIP_HEIGHT,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  stripImage: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
});
