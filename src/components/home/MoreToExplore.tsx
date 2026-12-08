import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { router } from 'expo-router';

import { PressableScale } from '@/components/common/PressableScale';
import { WalletGradientIcon } from '@/components/icons/AppIcons';
import { colors, fonts, radius } from '@/theme/tokens';

type Props = { data: { title: string; subtitle: string; cta: string } };

const enter = (i: number) => FadeInDown.duration(380).delay(60 + i * 70);

/** Full-bleed "There's more to explore" footer block above the bottom nav. */
export function MoreToExplore({ data }: Props) {
  return (
    <Animated.View style={styles.block}>
      <Animated.View entering={enter(0)}>
        <WalletGradientIcon size={ICON} />
      </Animated.View>
      <Animated.View entering={enter(1)} style={styles.center}>
        <Text style={styles.title}>{data.title}</Text>
        <Text style={styles.subtitle}>{data.subtitle}</Text>
      </Animated.View>
      <Animated.View entering={enter(2)}>
        <PressableScale
          accessibilityLabel={data.cta}
          scaleTo={0.94}
          onPress={() => router.push({ pathname: '/coming-soon', params: { title: 'All offers' } })}
          style={styles.button}
        >
          <Text style={styles.buttonText}>{data.cta}</Text>
        </PressableScale>
      </Animated.View>
    </Animated.View>
  );
}

// Measured from the 742px reference (÷1.8, relative to the band top at 3375pt):
// icon ink 24.4×21.7 at +12.2, title ink at +50.6, subtitle ink at +81.7,
// button 142×37 at +111.7, band runs to the nav (~+221).
const ICON = 21.8;

const styles = StyleSheet.create({
  block: {
    backgroundColor: colors.moreBg,
    alignItems: 'center',
    paddingTop: 12.5,
    paddingBottom: 72,
  },
  center: { alignItems: 'center' },
  title: {
    marginTop: 11.3,
    fontFamily: fonts.poppins.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8.4,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  button: {
    marginTop: 13.8,
    width: 142,
    height: 37.2,
    borderRadius: radius.pill,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontFamily: fonts.poppins.bold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: -0.2,
    color: colors.heading,
  },
});
