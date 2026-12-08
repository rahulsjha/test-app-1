import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, layout } from '@/theme/tokens';
import { PressableScale } from './PressableScale';

type Props = { title: string; subtitle?: string; showChevron?: boolean; right?: ReactNode; onPress?: () => void };

/** "Brand New Rewards ›" style header used by every section on the home screen. */
export function SectionHeader({ title, subtitle, showChevron = true, right, onPress }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <PressableScale onPress={onPress} style={styles.titleRow} accessibilityLabel={title}>
          <Text style={styles.title}>{title}</Text>
          {showChevron && (
            <View style={styles.chevron}>
              <Ionicons name="chevron-forward" size={12} color={colors.white} />
            </View>
          )}
        </PressableScale>
        {right}
      </View>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: layout.gutter, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontFamily: fonts.poppins.semibold, fontSize: 18, lineHeight: 26, color: colors.heading },
  chevron: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.chevronBg, alignItems: 'center', justifyContent: 'center' },
  subtitle: { marginTop: 2, fontFamily: fonts.inter.regular, fontSize: 14, lineHeight: 20, color: colors.textSecondary },
});
