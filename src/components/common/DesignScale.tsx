import { useState, type ReactNode } from 'react';
import { Platform, StyleSheet, View, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { SafeAreaInsetsContext, useSafeAreaInsets } from 'react-native-safe-area-context';
import { layout } from '@/theme/tokens';

/**
 * The Figma screens are drawn for a 412pt-wide phone. Instead of re-flowing every fixed size,
 * the whole UI is laid out at 412pt and scaled uniformly to the device width, so every phone
 * (320–430pt) shows the exact Figma proportions with nothing clipped or overlapping.
 *
 * The size is taken from this view's own layout (not useWindowDimensions): on Android edge-to-edge
 * the window height excludes the system navigation bar, which left a white strip under the tab bar.
 * Safe-area insets are divided by the scale so status-bar / home-indicator spacing stays correct.
 * Desktop web (wider than 412) is not scaled — screens render as a centred 412pt column.
 */
export function DesignScale({ children }: { children: ReactNode }) {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  const width = size?.width ?? window.width;
  const height = size?.height ?? window.height;
  const isDesktopWeb = Platform.OS === 'web' && width >= layout.screenWidth;
  const scale = isDesktopWeb ? 1 : width / layout.screenWidth;
  const onLayout = (e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    if (!size || Math.abs(size.width - w) > 0.5 || Math.abs(size.height - h) > 0.5) setSize({ width: w, height: h });
  };

  if (Math.abs(scale - 1) < 0.001) {
    return <View style={styles.fill} onLayout={onLayout}>{children}</View>;
  }

  const scaledInsets = {
    top: insets.top / scale, bottom: insets.bottom / scale, left: insets.left / scale, right: insets.right / scale,
  };
  return (
    <View style={styles.clip} onLayout={onLayout}>
      <View
        style={{
          position: 'absolute', left: 0, top: 0,
          width: layout.screenWidth, height: height / scale,
          transformOrigin: 'top left',
          transform: [{ scale }],
        }}
      >
        <SafeAreaInsetsContext.Provider value={scaledInsets}>{children}</SafeAreaInsetsContext.Provider>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  clip: { flex: 1, overflow: 'hidden' },
});
