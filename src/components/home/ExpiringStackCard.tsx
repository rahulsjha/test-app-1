import { Image, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { router } from 'expo-router';

import type { ExpiringStack } from '@/api/types';
import { PressableScale } from '@/components/common/PressableScale';

// The asset is a pre-composited 651 × 425 px crop (1.8 px/pt) of the three stacked
// photo cards, their shadow and the "4 favorites expiring soon" copy. In the 742 px
// reference it sits at x = 47 px, so it is 26.1pt from the left edge (not centred).
const S = 1.8;
const LEFT = 47 / S; // ≈ 26.1pt
const WIDTH = 651 / S; // ≈ 361.7pt
const HEIGHT = 425 / S; // ≈ 236.1pt

type Props = { data: ExpiringStack };

/** Stacked "favorites expiring soon" card that sits under Brand New Rewards. */
export function ExpiringStackCard({ data }: Props) {
  return (
    <Animated.View entering={FadeInDown.duration(420).delay(80)} style={styles.wrap}>
      <PressableScale
        accessibilityLabel={`${data.title}. ${data.subtitle}`}
        scaleTo={0.97}
        onPress={() => router.push({ pathname: '/coming-soon', params: { title: 'Expiring favorites' } })}
        style={styles.card}
      >
        <Image source={data.image} style={styles.image} resizeMode="stretch" />
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'flex-start', paddingLeft: LEFT },
  card: { width: WIDTH, height: HEIGHT },
  image: { width: '100%', height: '100%' },
});
