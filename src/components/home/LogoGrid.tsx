import type { ImageSourcePropType } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';
import { Image, type ImageProps } from 'expo-image';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { PressableScale } from '@/components/common/PressableScale';
import { colors, fonts, layout } from '@/theme/tokens';

export type LogoGridItem = { id: string; brand: string; logo: ImageSourcePropType; daysLeft: number };

type Variant = 'circle' | 'square';

type Props = {
  items: LogoGridItem[];
  variant: Variant;
  /** Defaults to opening the brand's offer screen. */
  onPressItem?: (item: LogoGridItem) => void;
};

// Measured from the Figma export (742px = 412pt): 4 columns on a 105pt pitch, rows 110pt apart.
// Circles are 63pt wide, centred at 47/152/257/362, in a 64pt-tall slot (Figma's circle frame is 63x64).
// Squares are 64pt tiles centred at 50/155/260/365. The square PNGs carry a 1-2px page-coloured
// margin on the left/top, so they render at 65pt to keep the visible tile at 64pt.
const COLUMN = 105;
const ROW_PITCH = 110;
const LOGO = { circle: 63, square: 65 } as const;
const SLOT = { circle: 64, square: 64 } as const;
const FIRST_CENTRE = { circle: layout.gutter + 31, square: layout.gutter + 33.5 } as const;
const LABEL_GAP = { circle: 4.4, square: 4.5 } as const;
const BRAND_LINE = 16;
const DAYS_LINE = 17;

const daysLabel = (n: number) => `${n} ${n === 1 ? 'day' : 'days'} left`;

const openOffer = (item: LogoGridItem) => router.push(`/offer/${item.id}`);

/** 4-column brand logo grid used by "Your Favorites" (circle) and "Expiring soon" (square). */
export function LogoGrid({ items, variant, onPressItem = openOffer }: Props) {
  const size = LOGO[variant];
  const slot = SLOT[variant];
  const gap = LABEL_GAP[variant];
  const rowGap = ROW_PITCH - (slot + gap + BRAND_LINE + DAYS_LINE);
  return (
    <View style={[styles.grid, { marginLeft: FIRST_CENTRE[variant] - COLUMN / 2, rowGap }]}>
      {items.map((item, i) => (
        <Animated.View
          key={item.id}
          entering={FadeInDown.delay(60 + i * 45).duration(360)}
          style={styles.cell}
        >
          <PressableScale
            onPress={() => onPressItem(item)}
            accessibilityLabel={`${item.brand}, ${daysLabel(item.daysLeft)}`}
            accessibilityHint="Opens this offer"
            scaleTo={0.92}
            hitSlop={4}
            style={styles.item}
          >
            <View style={[styles.slot, { height: slot }]}>
              <Image
                source={item.logo as ImageProps['source']}
                style={
                  variant === 'circle'
                    ? { width: size, height: size, borderRadius: size / 2 }
                    : [styles.square, { width: size, height: size }]
                }
                contentFit="cover"
                transition={150}
              />
            </View>
            <Text style={[styles.brand, { marginTop: gap }]} numberOfLines={1}>
              {item.brand}
            </Text>
            <Text style={[styles.days, item.daysLeft <= 3 && styles.daysUrgent]} numberOfLines={1}>
              {daysLabel(item.daysLeft)}
            </Text>
          </PressableScale>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', width: COLUMN * 4 },
  cell: { width: COLUMN, alignItems: 'center' },
  item: { alignItems: 'center', width: COLUMN },
  slot: { width: COLUMN, alignItems: 'center', justifyContent: 'center' },
  // The tile corners are baked into the PNG; the radius only trims the page-coloured margin.
  square: { borderRadius: 9 },
  brand: {
    fontFamily: fonts.inter.medium,
    fontSize: 12,
    lineHeight: BRAND_LINE,
    letterSpacing: 0.08,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  days: {
    fontFamily: fonts.inter.regular,
    fontSize: 11,
    lineHeight: DAYS_LINE,
    letterSpacing: 0.1,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  daysUrgent: { color: colors.urgent },
});
