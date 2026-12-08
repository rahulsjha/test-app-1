import { useState } from 'react';
import { router } from 'expo-router';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHome } from '@/hooks/useHome';
import { colors, layout } from '@/theme/tokens';
import { SectionHeader } from '@/components/common/SectionHeader';
import { HomeHeader } from '@/components/home/HomeHeader';
import { BrandNewRewards } from '@/components/home/BrandNewRewards';
import { ExpiringStackCard } from '@/components/home/ExpiringStackCard';
import { BrandTileCarousel } from '@/components/home/BrandTileCarousel';
import { LogoGrid } from '@/components/home/LogoGrid';
import { MonthlyHackCard } from '@/components/home/MonthlyHackCard';
import { RewardsNearby } from '@/components/home/RewardsNearby';
import { TreasureTrove } from '@/components/home/TreasureTrove';
import { ExploreBenefitsBanner } from '@/components/home/ExploreBenefitsBanner';
import { MoreToExplore } from '@/components/home/MoreToExplore';
import { BottomNav } from '@/components/home/BottomNav';

const soon = (title: string) => router.push({ pathname: '/coming-soon', params: { title } });

export default function HomeScreen() {
  const { data } = useHome();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'rewards' | 'nearby' | 'favorites'>('rewards');

  if (!data) {
    return <View style={[styles.root, styles.center]}><ActivityIndicator color={colors.textSecondary} /></View>;
  }

  return (
    <View style={styles.root}>
      <View style={styles.column}>
        <HomeHeader topInset={insets.top} placeholder={data.searchPlaceholder} tabs={data.topTabs} activeTab={tab} onTabChange={setTab} onSearchPress={() => soon('Search')} />
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <SectionHeader title="Brand New Rewards" subtitle="Be first to unlock the latest rewards." onPress={() => soon('Brand New Rewards')} />
            <BrandNewRewards items={data.brandNewRewards} />
          </View>
          <View style={styles.sectionTight}><ExpiringStackCard data={data.expiringStack} /></View>
          <View style={styles.section}>
            <SectionHeader title="Popular Rewards" subtitle="The most popular rewards right now." onPress={() => soon('Popular Rewards')} />
            <BrandTileCarousel items={data.popularRewards} />
          </View>
          <View style={styles.section}>
            <SectionHeader title="Your Favorites" subtitle="Everything you bookmarked, right here." onPress={() => soon('Your Favorites')} />
            <LogoGrid items={data.favorites} variant="circle" />
          </View>
          <View style={styles.section}><MonthlyHackCard data={data.monthlyHack} /></View>
          <View style={styles.section}><RewardsNearby data={data.nearby} /></View>
          <View style={styles.section}>
            <SectionHeader title="Expiring soon" subtitle="Claim them before they’re gone." onPress={() => soon('Expiring soon')} />
            <LogoGrid items={data.expiringSoon} variant="square" />
          </View>
          <View style={styles.section}>
            <SectionHeader title="Treasure Trove" showChevron={false} onPress={() => soon('Treasure Trove')} />
            <TreasureTrove items={data.treasureTrove} />
          </View>
          <View style={styles.sectionTight}><ExploreBenefitsBanner data={data.exploreBenefits} /></View>
          <View style={styles.section}>
            <SectionHeader title="Recommended for you" subtitle="Handpicked rewards you might love." onPress={() => soon('Recommended for you')} />
            <BrandTileCarousel items={data.recommended} />
          </View>
          <MoreToExplore data={data.moreToExplore} />
        </ScrollView>
        <BottomNav items={data.bottomNav} bottomInset={insets.bottom} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Web shows only the mobile UI: a centred 412pt phone column with clean edges.
  root: { flex: 1, backgroundColor: Platform.OS === 'web' ? '#E4E6E5' : colors.pageBg, alignItems: 'center' },
  center: { justifyContent: 'center' },
  column: {
    flex: 1, width: '100%', maxWidth: layout.screenWidth, backgroundColor: colors.pageBg, overflow: 'hidden',
    ...(Platform.OS === 'web'
      ? { boxShadow: '0 0 0 1px rgba(0,0,0,0.04), 0 12px 40px rgba(0,0,0,0.10)' }
      : null),
  },
  scroll: { flex: 1 },
  content: { paddingTop: 20 },
  section: { marginBottom: 28 },
  sectionTight: { marginBottom: 24 },
});
