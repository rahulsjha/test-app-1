import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { CoinsIcon, HeartIcon, MapPinIcon, WalletGradientIcon } from '@/components/icons/AppIcons';
import { PressableScale } from '@/components/common/PressableScale';
import { colors, fonts, radius } from '@/theme/tokens';

type TabId = 'rewards' | 'nearby' | 'favorites';

type Props = {
  topInset: number;
  placeholder: string;
  tabs: { id: TabId; label: string }[];
  activeTab: TabId;
  onTabChange: (id: TabId) => void;
  onSearchPress?: () => void;
};

/*
 * Every number below is measured from the 742px Figma export (1.8px per pt), in pt below the status bar:
 * pill 13→75, tab icons 92–98 → 121–125, label baseline 145, active bar 154.2→157.2, divider + shadow at 157.2.
 */
const PILL_TOP = 13;
const PILL_H = 62;
const ROW_H = 82.2; // pill bottom (75) → divider (157.2)
const TAB_W = 102; // tab centres 109 / 211 / 313
const GROUP_SHIFT = 10; // the tab group sits 5pt right of screen centre in the design
const BAR_W = 80.8;
const BAR_LEFT = 9.2; // the bar is ~1.5pt left of the tab centre in Figma
const BAR_H = 3;
const SHADOW_H = 7;
const LABEL_TOP = 55.1;

/** Each glyph is absolutely placed at its Figma box (relative to its 102pt tab cell and the row top). */
const TAB_ICONS: Record<TabId, { Icon: (p: { size?: number }) => React.JSX.Element; size: number; left: number; top: number }> = {
  rewards: { Icon: CoinsIcon, size: 28, left: 36, top: 17 },
  nearby: { Icon: MapPinIcon, size: 31.6, left: 39.2, top: 18.4 },
  favorites: { Icon: HeartIcon, size: 23.6, left: 39.8, top: 22.9 },
};

function TabItem({
  id,
  label,
  active,
  index,
  onPress,
}: {
  id: TabId;
  label: string;
  active: boolean;
  index: number;
  onPress: () => void;
}) {
  const icon = TAB_ICONS[id];
  const sel = useSharedValue(active ? 1 : 0);
  const pop = useSharedValue(1);

  useEffect(() => {
    sel.value = withTiming(active ? 1 : 0, { duration: 220 });
    if (active) pop.value = withSequence(withTiming(1.14, { duration: 120 }), withSpring(1, { damping: 9, stiffness: 220 }));
  }, [active, sel, pop]);

  const iconStyle = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));
  const labelColor = useAnimatedStyle(() => ({ color: interpolateColor(sel.value, [0, 1], [colors.textSecondary, colors.heading]) }));

  return (
    <PressableScale
      style={styles.tab}
      scaleTo={0.94}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      accessibilityLabel={label}
    >
      <Animated.View
        entering={FadeInDown.delay(80 + index * 60).duration(380)}
        style={[styles.icon, { left: icon.left, top: icon.top }]}
      >
        <Animated.View style={iconStyle}>
          <icon.Icon size={icon.size} />
        </Animated.View>
      </Animated.View>
      <Animated.Text
        style={[styles.label, active ? styles.labelActive : styles.labelInactive, labelColor]}
        numberOfLines={1}
      >
        {label}
      </Animated.Text>
    </PressableScale>
  );
}

export function HomeHeader({ topInset, placeholder, tabs, activeTab, onTabChange, onSearchPress }: Props) {
  const activeIndex = Math.max(0, tabs.findIndex((t) => t.id === activeTab));
  const pos = useSharedValue(activeIndex);

  useEffect(() => {
    pos.value = withTiming(activeIndex, { duration: 280, easing: Easing.out(Easing.cubic) });
  }, [activeIndex, pos]);

  const barStyle = useAnimatedStyle(() => ({ transform: [{ translateX: pos.value * TAB_W }] }));

  return (
    <View style={[styles.root, { paddingTop: topInset + PILL_TOP }]}>
      <Animated.View entering={FadeIn.duration(350)}>
        <PressableScale
          style={styles.search}
          scaleTo={0.98}
          onPress={onSearchPress}
          accessibilityRole="search"
          accessibilityLabel={placeholder}
          accessibilityHint="Opens search"
        >
          <View style={styles.searchIcon}><WalletGradientIcon size={22} /></View>
          <Text style={styles.placeholder} numberOfLines={1}>{placeholder}</Text>
        </PressableScale>
      </Animated.View>

      <View style={styles.tabsRow} accessibilityRole="tablist">
        <View style={[styles.tabsGroup, { width: tabs.length * TAB_W }]}>
          {tabs.map((tab, i) => (
            <TabItem
              key={tab.id}
              id={tab.id}
              label={tab.label}
              index={i}
              active={tab.id === activeTab}
              onPress={() => onTabChange(tab.id)}
            />
          ))}
          <Animated.View pointerEvents="none" style={[styles.bar, barStyle]} />
        </View>
      </View>

      {/* Divider + soft shadow cast onto the scroll content below the fixed header (sampled from Figma). */}
      <View pointerEvents="none" style={styles.shadowWrap}>
        <LinearGradient
          colors={[
            'rgba(0,0,0,0.35)',
            'rgba(0,0,0,0.27)',
            'rgba(0,0,0,0.2)',
            'rgba(0,0,0,0.14)',
            'rgba(0,0,0,0.1)',
            'rgba(0,0,0,0.07)',
            'rgba(0,0,0,0.045)',
            'rgba(0,0,0,0.02)',
            'rgba(0,0,0,0)',
          ]}
          locations={[0, 0.08, 0.16, 0.25, 0.33, 0.44, 0.6, 0.78, 1]}
          style={styles.shadow}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.pageBg,
    zIndex: 10,
    elevation: 4,
  },
  search: {
    marginLeft: 14.8,
    marginRight: 14.6,
    height: PILL_H,
    borderRadius: radius.pill,
    backgroundColor: colors.pageBg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    boxShadow: '0px 1.5px 4px rgba(0,0,0,0.16)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 24,
    paddingRight: 20,
  },
  searchIcon: { width: 24.4, height: 22, marginRight: 13, alignItems: 'center', justifyContent: 'center' },
  placeholder: {
    flex: 1,
    fontFamily: fonts.poppins.regular,
    fontSize: 17,
    lineHeight: 24,
    color: colors.textSecondary,
    includeFontPadding: false,
  },
  tabsRow: {
    height: ROW_H,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingLeft: GROUP_SHIFT,
  },
  tabsGroup: { flexDirection: 'row', height: ROW_H },
  tab: { width: TAB_W, height: ROW_H },
  icon: { position: 'absolute' },
  label: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: LABEL_TOP,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    includeFontPadding: false,
  },
  labelActive: { fontFamily: fonts.poppins.medium },
  labelInactive: { fontFamily: fonts.poppins.regular },
  bar: {
    position: 'absolute',
    bottom: 0,
    left: BAR_LEFT,
    width: BAR_W,
    height: BAR_H,
    borderTopLeftRadius: BAR_H,
    borderTopRightRadius: BAR_H,
    backgroundColor: colors.heading,
  },
  // Pinned to the header's bottom edge with a fixed offset. Never top:'100%': on Android a percentage
  // ignores the status-bar padding, which drew this shadow through the tab icons.
  shadowWrap: { position: 'absolute', left: 0, right: 0, bottom: -SHADOW_H, height: SHADOW_H },
  shadow: { height: SHADOW_H },
});
