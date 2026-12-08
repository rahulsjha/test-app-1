import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PressableScale } from '@/components/common/PressableScale';
import { WalletGradientIcon } from '@/components/icons/AppIcons';
import { colors, fonts, layout } from '@/theme/tokens';

/** Generic landing screen for actions whose real screen isn't designed yet. Usage: router.push({ pathname: '/coming-soon', params: { title: 'Wallet' } }) */
export default function ComingSoon() {
  const { title = 'Coming soon' } = useLocalSearchParams<{ title?: string }>();
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <View style={[styles.column, { paddingTop: insets.top + 12 }]}>
        <View style={styles.bar}>
          <PressableScale onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={styles.back} accessibilityLabel="Back">
            <Ionicons name="chevron-back" size={22} color={colors.heading} />
          </PressableScale>
          <Text style={styles.barTitle} numberOfLines={1}>{title}</Text>
          <View style={styles.back} />
        </View>
        <Animated.View entering={FadeInUp.duration(400)} style={styles.body}>
          <WalletGradientIcon size={40} />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.sub}>This part of the app is on its way. Your rewards are safe in the meantime.</Text>
          <PressableScale onPress={() => router.replace('/')} style={styles.cta} accessibilityLabel="Back to rewards">
            <Text style={styles.ctaText}>Back to rewards</Text>
          </PressableScale>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.pageBg, alignItems: 'center' },
  column: { flex: 1, width: '100%', maxWidth: layout.screenWidth },
  bar: { height: 48, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
  back: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  barTitle: { flex: 1, textAlign: 'center', fontFamily: fonts.poppins.semibold, fontSize: 17, color: colors.heading },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 12, marginTop: -60 },
  title: { fontFamily: fonts.poppins.semibold, fontSize: 22, color: colors.heading, textAlign: 'center' },
  sub: { fontFamily: fonts.inter.regular, fontSize: 15, lineHeight: 22, color: colors.textSecondary, textAlign: 'center' },
  cta: { marginTop: 8, backgroundColor: colors.yellow, borderRadius: 999, paddingHorizontal: 24, height: 44, justifyContent: 'center' },
  ctaText: { fontFamily: fonts.poppins.semibold, fontSize: 16, color: colors.heading },
});
