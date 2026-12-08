/** Local bundled image (result of require('./x.png')) — accepted by both RN Image and expo-image. */
export type AppImage = number;

export type Channel = 'Online' | 'In-Store';

export interface BrandNewReward {
  id: string;
  brand: string;
  category: string;
  tags: string;
  headerColor: string;
  logo?: AppImage;
  logoFallback?: { bg: string; text: string };
  verified: boolean;
  channels: Channel[];
  title: string;
  description: string;
  card: AppImage;
  activated: boolean;
  daysLeft: number;
}

export interface ExpiringStack { title: string; subtitle: string; image: AppImage }

export interface BrandTileOffer {
  id: string;
  brand: string;
  headerColor: string;
  tile: AppImage;
  wordmark?: AppImage; // when absent, render `nameText`
  nameText?: string;
  nameStyle?: 'plain' | 'spaced';
  offer: string;
}

export interface FavoriteBrand { id: string; brand: string; logo: AppImage; daysLeft: number }

export interface MonthlyHack {
  month: string;
  resetsLabel: string;
  subtitle: string;
  step: number;
  totalSteps: number;
  kicker: string;
  title: string;
  value: string;
  valueLabel: string;
  description: string;
  checklist: { id: string; label: string; done: boolean }[];
  includedBrands: { id: string; brand: string; logo: AppImage }[];
  cta: string;
}

export interface NearbyReward {
  id: string;
  brand: string;
  logo: AppImage;
  color: string;
  description: string;
  distance: string;
  daysLeft: number;
  pill: { bg: string; fg: string };
}

export interface ExpiringSoonBrand { id: string; brand: string; logo: AppImage; daysLeft: number }

export interface TreasureBenefit {
  id: string;
  banner: AppImage;
  category: string;
  categoryColor: string;
  title: string;
  description: string;
  card: AppImage;
}

export interface HomeData {
  searchPlaceholder: string;
  topTabs: { id: 'rewards' | 'nearby' | 'favorites'; label: string }[];
  brandNewRewards: BrandNewReward[];
  expiringStack: ExpiringStack;
  popularRewards: BrandTileOffer[];
  favorites: FavoriteBrand[];
  monthlyHack: MonthlyHack;
  nearby: { location: string; items: NearbyReward[] };
  expiringSoon: ExpiringSoonBrand[];
  treasureTrove: TreasureBenefit[];
  exploreBenefits: { text: string; cta: string };
  recommended: BrandTileOffer[];
  moreToExplore: { title: string; subtitle: string; cta: string };
  bottomNav: { id: string; label: string; active?: boolean }[];
}

export interface OfferDetail {
  id: string;
  brand: string;
  category: string;
  tags: string;
  logo?: AppImage;
  logoFallback?: { bg: string; text: string };
  channels: Channel[];
  title: string;
  summary: string;
  activation: { message: string; card: AppImage; activated: boolean };
  endsOn: string;
  terms: string;
  termsLinkLabel: string;
  links: { id: string; label: string }[];
  nextBestCards: { id: string; card: AppImage; rate: string }[];
}
