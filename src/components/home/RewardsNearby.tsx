import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { PressableScale } from '@/components/common/PressableScale';
import { SectionHeader } from '@/components/common/SectionHeader';
import type { NearbyReward } from '@/api/types';
import { colors, fonts, layout, radius, shadow } from '@/theme/tokens';

// Measured from 07-rewards-nearby.png (742px = 412pt, 1.8px per pt).
const COL_GAP = 8; // 15px between columns
const ROW_GAP = 20; // 37px between rows
const CARD_W = (layout.screenWidth - layout.gutter * 2 - COL_GAP) / 2; // 186
const CARD_H = 163; // 293px
const TOP_H = 71; // white logo area, 128px
const CARD_RADIUS = 22; // corner reaches the straight edge ~40px down
const LOGO_W = 167; // logo PNGs are ~300x84px at reference scale
const LOGO_H = 47;

type Props = {
  data: { location: string; items: NearbyReward[] };
  onPressItem?: (item: NearbyReward) => void;
  onPressLocation?: () => void;
};

/** "Rewards Nearby" header with location chip, then a 2-column grid of brand reward cards. */
const openOffer = (item: NearbyReward) => router.push(`/offer/${item.id}`);
const comingSoon = (title: string) => router.push({ pathname: '/coming-soon', params: { title } });

export function RewardsNearby({
  data,
  onPressItem = openOffer,
  onPressLocation = () => comingSoon('Change location'),
}: Props) {
  return (
    <View>
      <SectionHeader
        title="Rewards Nearby"
        subtitle="Discover rewards around you."
        onPress={() => comingSoon('Rewards Nearby')}
        right={
          <PressableScale
            onPress={onPressLocation}
            style={styles.chip}
            accessibilityLabel={`Location: ${data.location}. Change location`}
          >
            <Ionicons name="location-outline" size={15} color={colors.heading} />
            <Text style={styles.chipText}>{data.location}</Text>
          </PressableScale>
        }
      />
      <View style={styles.grid}>
        {data.items.map((item, i) => (
          <Animated.View key={item.id} entering={FadeInDown.delay(i * 60).duration(420)}>
            <NearbyCard item={item} onPress={() => onPressItem(item)} />
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

function NearbyCard({ item, onPress }: { item: NearbyReward; onPress: () => void }) {
  const daysLabel = `${item.daysLeft} days left`;
  return (
    <PressableScale
      onPress={onPress}
      style={styles.card}
      accessibilityLabel={`${item.brand}. ${item.description} ${item.distance} away, ${daysLabel}`}
    >
      <View style={styles.clip}>
        <View style={styles.top}>
          <Image source={item.logo} style={styles.logo} resizeMode="contain" accessibilityIgnoresInvertColors />
        </View>
        <View style={[styles.bottom, { backgroundColor: item.color }]}>
          <Text style={styles.description} numberOfLines={3}>
            {item.description}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.distance}>
              <Ionicons name="location-outline" size={13} color={colors.white} />
              <Text style={styles.distanceText}>{item.distance}</Text>
            </View>
            <View style={[styles.pill, { backgroundColor: item.pill.bg }]}>
              <Ionicons name="timer-outline" size={9} color={item.pill.fg} />
              <Text style={[styles.pillText, { color: item.pill.fg }]}>{daysLabel}</Text>
            </View>
          </View>
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  chipText: { fontFamily: fonts.inter.regular, fontSize: 12, lineHeight: 16, color: colors.heading },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: COL_GAP,
    rowGap: ROW_GAP,
    paddingHorizontal: layout.gutter,
    paddingTop: 6,
  },
  card: {
    width: CARD_W,
    height: CARD_H,
    borderRadius: CARD_RADIUS,
    backgroundColor: colors.white,
    ...shadow.card,
  },
  clip: { flex: 1, borderRadius: CARD_RADIUS, overflow: 'hidden' },
  top: { height: TOP_H, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  logo: { width: LOGO_W, height: LOGO_H },

  bottom: { flex: 1, paddingTop: 15.5, paddingLeft: 8, paddingRight: 5 },
  description: { fontFamily: fonts.inter.semibold, fontSize: 11, lineHeight: 13.3, color: colors.white },

  metaRow: {
    position: 'absolute',
    left: 8,
    right: 11.5,
    bottom: 11,
    height: 14.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  distance: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: -3.5 },
  distanceText: { fontFamily: fonts.inter.regular, fontSize: 11.5, lineHeight: 14, color: colors.white },

  pill: {
    height: 14.5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingLeft: 6,
    paddingRight: 6,
    borderRadius: radius.pill,
  },
  pillText: { fontFamily: fonts.inter.medium, fontSize: 9, lineHeight: 11 },
});
