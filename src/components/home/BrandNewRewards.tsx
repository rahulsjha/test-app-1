import { memo } from 'react';
import { router } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, View, type ListRenderItem } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import type { BrandNewReward, Channel } from '@/api/types';
import { PressableScale } from '@/components/common/PressableScale';
import { colors, fonts, layout, radius } from '@/theme/tokens';

// Measured from 02-brand-new-rewards.png (742px = 412pt, 1.8px/pt).
const CARD_W = 313;
const CARD_H = 296;
const GAP = 8;
const BAND_H = 72;
const LOGO = 73; // asset already carries the 1.5pt grey ring
const BADGE = 24;
const PAD_X = 18; // body text inset
const TITLE_GREY = '#7D7D7D';
const LOGO_RING = '#D7D7D7';
const BADGE_BG = '#DDE8FF';

type Props = { items: BrandNewReward[] };

const CHANNEL_ICON: Record<Channel, { name: keyof typeof MaterialIcons.glyphMap; size: number }> = {
  Online: { name: 'public', size: 10 },
  'In-Store': { name: 'location-on', size: 11 },
};

function Logo({ item }: { item: BrandNewReward }) {
  return (
    <View style={styles.logoWrap}>
      {item.logo ? (
        <Image source={item.logo} style={styles.logoImg} resizeMode="cover" />
      ) : (
        <View style={[styles.logoFallback, { backgroundColor: item.logoFallback?.bg ?? colors.pill.red }]}>
          <View style={styles.wordmark}>
            <Text style={styles.wordmarkText} numberOfLines={1}>
              {item.logoFallback?.text ?? item.brand}
            </Text>
          </View>
        </View>
      )}
      {item.verified && (
        <View style={styles.badge}>
          <MaterialCommunityIcons name="check-decagram" size={15} color={colors.link} />
        </View>
      )}
    </View>
  );
}

const openOffer = (id: string) => router.push(`/offer/${id}`);
const openTerms = () => router.push({ pathname: '/coming-soon', params: { title: 'Terms & Details' } });

const RewardCard = memo(function RewardCard({ item, index }: { item: BrandNewReward; index: number }) {
  return (
    <Animated.View entering={FadeInRight.delay(60 + index * 90).duration(450)}>
      <PressableScale
        style={styles.card}
        scaleTo={0.98}
        onPress={() => openOffer(item.id)}
        accessibilityLabel={`${item.brand}: ${item.title}. ${item.description} ${item.daysLeft} days left`}
      >
        <View style={[styles.band, { backgroundColor: item.headerColor }]}>
          <View style={styles.categoryRow}>
            <MaterialCommunityIcons name="hamburger" size={12} color={colors.white} style={styles.categoryIcon} />
            <Text style={styles.bandText} numberOfLines={1}>{item.category}</Text>
          </View>
          <Text style={[styles.bandText, styles.tags]} numberOfLines={1}>{item.tags}</Text>
        </View>

        <Logo item={item} />

        <View style={styles.cardCol}>
          <Image source={item.card} style={styles.cardImg} resizeMode="cover" />
          {item.activated && (
            <View style={styles.activatedRow}>
              <MaterialCommunityIcons name="check-decagram" size={12} color={colors.link} />
              <Text style={styles.activated}>Activated</Text>
            </View>
          )}
        </View>

        <View style={styles.body}>
          <View style={styles.channels}>
            {item.channels.map((c, i) => (
              <View key={c} style={[styles.channel, i > 0 && styles.channelGap]}>
                <MaterialIcons name={CHANNEL_ICON[c].name} size={CHANNEL_ICON[c].size} color={colors.textPrimary} />
                <Text style={styles.channelText}>{c}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.brand} numberOfLines={1}>{item.brand}</Text>
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.desc} numberOfLines={3}>{item.description}</Text>
        </View>

        <View style={styles.footer}>
          <PressableScale onPress={openTerms} scaleTo={0.94} hitSlop={8} accessibilityLabel="Terms and details">
            <Text style={styles.terms}>Terms Apply</Text>
          </PressableScale>
          <View style={styles.days}>
            <Ionicons name="timer-outline" size={12} color={colors.textPrimary} style={styles.timer} />
            <Text style={styles.daysText}>{item.daysLeft} days left</Text>
          </View>
        </View>
      </PressableScale>
    </Animated.View>
  );
});

/** "Brand New Rewards" horizontal snap carousel; the section header is rendered by the screen. */
export function BrandNewRewards({ items }: Props) {
  const renderItem: ListRenderItem<BrandNewReward> = ({ item, index }) => <RewardCard item={item} index={index} />;
  return (
    <FlatList
      data={items}
      keyExtractor={(it) => it.id}
      renderItem={renderItem}
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={CARD_W + GAP}
      snapToAlignment="start"
      decelerationRate="fast"
      disableIntervalMomentum
      contentContainerStyle={styles.list}
      ItemSeparatorComponent={Separator}
    />
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: layout.gutter },
  separator: { width: GAP },

  card: {
    width: CARD_W,
    height: CARD_H,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },

  band: { height: BAND_H, paddingTop: 14, paddingRight: 16, alignItems: 'flex-end' },
  categoryRow: { flexDirection: 'row', alignItems: 'center' },
  categoryIcon: { marginRight: 5 },
  bandText: { fontFamily: fonts.inter.regular, fontSize: 12, lineHeight: 16, color: colors.white },
  tags: { marginTop: 3.5 },

  logoWrap: { position: 'absolute', top: 54, left: 15, width: LOGO, height: LOGO },
  logoImg: { width: LOGO, height: LOGO, borderRadius: LOGO / 2 },
  logoFallback: {
    width: LOGO,
    height: LOGO,
    borderRadius: LOGO / 2,
    borderWidth: 2,
    borderColor: LOGO_RING,
    marginTop: 1.5, // Figma's Nintendo mark sits ~1.5pt lower than the photo logos
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  wordmark: {
    borderWidth: 1.5,
    borderColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 4,
    height: 14,
    justifyContent: 'center',
    maxWidth: LOGO - 6,
  },
  wordmarkText: {
    fontFamily: fonts.inter.bold,
    fontSize: 10.5,
    lineHeight: 12,
    letterSpacing: -0.2,
    color: colors.white,
  },
  badge: {
    position: 'absolute',
    left: 55.5,
    top: 54.5,
    width: BADGE,
    height: BADGE,
    borderRadius: BADGE / 2,
    backgroundColor: BADGE_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardCol: { position: 'absolute', top: 84, right: 15, alignItems: 'flex-end' },
  cardImg: { width: 73, height: 44, borderRadius: 4 },
  activatedRow: { flexDirection: 'row', alignItems: 'center', height: 16, marginTop: 4, marginRight: 2 },
  activated: {
    fontFamily: fonts.inter.semibold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.link,
    marginLeft: 3,
  },

  body: { paddingHorizontal: PAD_X, marginTop: 137 - BAND_H },
  channels: { flexDirection: 'row', alignItems: 'center', height: 16 },
  channel: { flexDirection: 'row', alignItems: 'center' },
  channelGap: { marginLeft: 4 },
  channelText: {
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textPrimary,
    marginLeft: 4,
  },
  brand: {
    fontFamily: fonts.poppins.semibold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.textPrimary,
    marginTop: 3.5,
  },
  title: {
    fontFamily: fonts.poppins.regular,
    fontSize: 16,
    lineHeight: 22,
    color: TITLE_GREY,
    marginTop: 1,
  },
  desc: {
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.textPrimary,
    marginTop: 3,
  },

  footer: {
    position: 'absolute',
    left: PAD_X,
    right: PAD_X,
    bottom: 8.5,
    height: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  terms: { fontFamily: fonts.inter.regular, fontSize: 12, lineHeight: 16, color: colors.link },
  days: { flexDirection: 'row', alignItems: 'center' },
  timer: { marginRight: 4 },
  daysText: { fontFamily: fonts.inter.regular, fontSize: 12, lineHeight: 16, color: colors.textPrimary },
});
