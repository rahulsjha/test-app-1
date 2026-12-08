import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { router, useFocusEffect } from 'expo-router';

import { PressableScale } from '@/components/common/PressableScale';
import { BalloonIcon, CoinsIcon, HomeIcon, WalletGradientIcon, WalletIcon } from '@/components/icons/AppIcons';
import { colors, fonts } from '@/theme/tokens';

type NavItem = { id: string; label: string; active?: boolean };
type Props = { items: NavItem[]; bottomInset: number };

// Reference (742px @1.8 ÷ 1.8): bar top border at 3596pt, icon ink centred 22.6pt below it
// (home 20.6×20, wallet 19.4×20, travel 23.3×23.9, rewards 22.8×20.6), 12pt Poppins labels
// with the ascender 45.7pt below the top; 65pt tall before the safe-area inset.
const BAR_HEIGHT = 65;
const ICON_BOX = 28;

/** Vector icon per tab; inactive icons are grey, the active one darkens (coins + annabeth keep their brand colours). */
function renderIcon(id: string, active: boolean): ReactNode {
  const color = active ? colors.heading : colors.textSecondary;
  switch (id) {
    case 'home':
      return <HomeIcon size={25.5} color={color} bg={colors.pageBg} />;
    case 'wallet':
      return <WalletIcon size={25} color={color} bg={colors.pageBg} />;
    case 'annabeth':
      return <WalletGradientIcon size={20.5} />;
    case 'travel':
      return <BalloonIcon size={28.5} color={color} bg={colors.pageBg} />;
    case 'rewards':
      return <CoinsIcon size={21} />;
    default:
      return null;
  }
}

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function NavTab({ item, active, onPress }: { item: NavItem; active: boolean; onPress: () => void }) {
  const progress = useSharedValue(active ? 1 : 0);
  const pop = useSharedValue(1);
  const first = useRef(true);

  useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, { duration: 220 });
    if (first.current) {
      first.current = false;
      return;
    }
    if (active) {
      pop.value = withSequence(
        withTiming(1.16, { duration: 110 }),
        withSpring(1, { damping: 9, stiffness: 260 }),
      );
    }
  }, [active, progress, pop]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pop.value }, { translateY: -1.5 * (pop.value - 1) * 10 }],
  }));
  const labelStyle = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0, 1], [colors.textSecondary, colors.heading]),
  }));

  return (
    <PressableScale
      accessibilityRole="tab"
      accessibilityLabel={item.label}
      accessibilityState={{ selected: active }}
      scaleTo={0.9}
      onPress={onPress}
      style={styles.item}
    >
      <Animated.View style={[styles.iconBox, iconStyle]}>{renderIcon(item.id, active)}</Animated.View>
      <Animated.Text
        numberOfLines={1}
        style={[styles.label, { fontFamily: active ? fonts.poppins.medium : fonts.poppins.regular }, labelStyle]}
      >
        {item.label}
      </Animated.Text>
    </PressableScale>
  );
}

/** Five-column bottom tab bar. "rewards" is this screen; the other tabs animate, then open their screen. */
export function BottomNav({ items, bottomInset }: Props) {
  const homeId = items.find((i) => i.active)?.id ?? items[0]?.id;
  const [selected, setSelected] = useState(homeId);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Coming back to this screen puts the highlight back on its own tab.
  useFocusEffect(
    useCallback(() => {
      setSelected(homeId);
      return () => {
        if (timer.current) clearTimeout(timer.current);
      };
    }, [homeId]),
  );

  const onPress = (item: NavItem) => {
    setSelected(item.id);
    if (item.id === homeId) return;
    if (timer.current) clearTimeout(timer.current);
    // Let the selection animation read before the screen changes.
    timer.current = setTimeout(() => {
      router.push({ pathname: '/coming-soon', params: { title: capitalise(item.label) } });
    }, 240);
  };

  return (
    <View
      accessibilityRole="tabbar"
      style={[styles.bar, { height: BAR_HEIGHT + bottomInset, paddingBottom: bottomInset }]}
    >
      {items.map((item) => (
        <NavTab key={item.id} item={item} active={item.id === selected} onPress={() => onPress(item)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.pageBg,
    borderTopWidth: 1 / 1.8,
    borderTopColor: '#E9EAE9',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2.5,
    shadowOffset: { width: 0, height: -1 },
    elevation: 8,
  },
  item: { flex: 1, alignItems: 'center', paddingTop: 8.6 },
  iconBox: { height: ICON_BOX, alignItems: 'center', justifyContent: 'center' },
  label: { marginTop: 5.3, fontSize: 12, lineHeight: 18 },
});
