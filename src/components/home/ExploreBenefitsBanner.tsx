import { StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';

import { PressableScale } from '@/components/common/PressableScale';
import { colors, fonts, layout } from '@/theme/tokens';

type Props = { data: { text: string; cta: string }; onPress?: () => void };

const openWalletBenefits = () => router.push({ pathname: '/coming-soon', params: { title: 'Wallet benefits' } });

/** "Explore all the benefits from the wallet" strip with the yellow "View all benefits" CTA. */
export function ExploreBenefitsBanner({ data, onPress }: Props) {
  return (
    <Animated.View style={styles.banner} entering={FadeIn.duration(400)}>
      <Text style={styles.text} numberOfLines={2}>
        {data.text}
      </Text>
      <PressableScale style={styles.button} scaleTo={0.95} onPress={onPress ?? openWalletBenefits} accessibilityLabel={data.cta}>
        <Text style={styles.buttonLabel} numberOfLines={1}>
          {data.cta}
        </Text>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    marginHorizontal: layout.gutter,
    height: 76,
    borderRadius: 16,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    width: 170,
    fontFamily: fonts.inter.regular,
    fontSize: 17,
    lineHeight: 18,
    color: colors.heading,
  },
  button: {
    width: 134,
    height: 35,
    borderRadius: 10,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLabel: {
    fontFamily: fonts.poppins.semibold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.heading,
    includeFontPadding: false,
  },
});
