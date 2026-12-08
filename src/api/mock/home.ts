import { images } from '@/assets';
import { colors } from '@/theme/tokens';
import type { HomeData } from '../types';

const b = images.brands;

// Copy is verbatim from the Figma frame (including its typos) so the UI matches 1:1.
export const homeMock: HomeData = {
  searchPlaceholder: 'search or ask annabeth',
  topTabs: [
    { id: 'rewards', label: 'Rewards' },
    { id: 'nearby', label: 'Nearby' },
    { id: 'favorites', label: 'Favorites' },
  ],
  brandNewRewards: [
    {
      id: 'mcd', brand: 'McDonald’s', category: 'Fast Food Chains', tags: '#Fries #HappyMeal #McFlurry',
      headerColor: colors.brand.mcdonaldsYellow, logo: b.circle_mcdonalds, verified: true,
      channels: ['Online', 'In-Store'], title: 'Mobile Order & Pay',
      description: 'Spend $15 or more using your eligible card and earn $5 back, up to 3 times (total of $15).',
      card: images.cards.amex_blue_sm, activated: true, daysLeft: 30,
    },
    {
      id: 'nintendo', brand: 'Nintendo', category: 'Gaming', tags: '#eShop #Switch #Games',
      headerColor: colors.brand.nintendoBlue, logoFallback: { bg: '#E60012', text: 'Nintendo' }, verified: true,
      channels: ['Online'], title: 'Digital Gift Card',
      description: 'Get 7% off on your Nintendo eShop digital gift card purchase.',
      card: images.cards.amex_blue_sm, activated: true, daysLeft: 30,
    },
  ],
  expiringStack: {
    title: '4 favorites expiring soon',
    subtitle: 'Sephora, Adidas, GAP, Wendy’s, use rewards now',
    image: images.photos.expiring_stack,
  },
  popularRewards: [
    { id: 'alo', brand: 'alo', headerColor: colors.brand.alo, tile: b.tile_alo, nameText: 'alo', nameStyle: 'plain', offer: '10% Cashback' },
    { id: 'lululemon', brand: 'lululemon', headerColor: colors.brand.lululemon, tile: b.tile_lululemon, wordmark: b.wordmark_lululemon, offer: '3x points' },
    { id: 'marcjacobs', brand: 'Marc Jacobs', headerColor: colors.brand.marcJacobs, tile: b.tile_marcjacobs, nameText: 'MARC JACOBS', nameStyle: 'spaced', offer: '3x points' },
  ],
  favorites: [
    { id: 'sephora', brand: 'Sephora', logo: b.circle_sephora, daysLeft: 20 },
    { id: 'walmart', brand: 'Walmart', logo: b.circle_walmart, daysLeft: 3 },
    { id: 'adidas', brand: 'Adidas', logo: b.circle_adidas, daysLeft: 3 },
    { id: 'gap', brand: 'GAP', logo: b.circle_gap, daysLeft: 2 },
    { id: 'macys', brand: 'Macy’s', logo: b.circle_macys, daysLeft: 10 },
    { id: 'nordstrom', brand: 'Nordstrom', logo: b.circle_nordstrom, daysLeft: 1 },
    { id: 'wendys', brand: 'Wendy\'s®', logo: b.circle_wendys, daysLeft: 3 },
    { id: 'subway', brand: 'Subway', logo: b.circle_subway, daysLeft: 3 },
  ],
  monthlyHack: {
    month: 'May', resetsLabel: 'Resets June 1', subtitle: 'Discover this month’s reward shortcuts',
    step: 2, totalSteps: 3, kicker: 'THIS MONTH’S HACK', title: 'Amex Gold Dining Combo',
    value: '$350', valueLabel: 'est. value',
    description: 'Use Amex Gold at restaurants, cafes & bars all April. Stack 4x pts on every meal + activate Starbucks & Panera offers.',
    checklist: [
      { id: 'c1', label: 'Amex Gold set as defualt for dining', done: true },
      { id: 'c2', label: 'Activate Starbucks offer · 4x pts', done: true },
      { id: 'c3', label: 'Dine out 8+ times this month', done: false },
    ],
    includedBrands: [
      { id: 'walmart', brand: 'Walmart', logo: b.circle_walmart },
      { id: 'sephora', brand: 'Sephora', logo: b.circle_sephora },
      { id: 'gap', brand: 'GAP', logo: b.circle_gap },
      { id: 'hm', brand: 'H&M', logo: b.circle_hm },
    ],
    cta: 'Find dining spots nearby',
  },
  nearby: {
    location: 'Tracy, CA',
    items: [
      { id: 'mcd', brand: 'McDonald’s', logo: b.nearby_mcdonalds, color: colors.brand.nearbyRed,
        description: 'Spend $15 or more using your eligible card and earn $5 back, up to 3 times (total of $15).',
        distance: '2.4 mi', daysLeft: 30, pill: { bg: colors.pill.yellow, fg: colors.white } },
      { id: 'cumberland', brand: 'Cumberland Farms', logo: b.nearby_cumberland, color: colors.brand.nearbyBlue,
        description: 'Earn 4% back on purchases, up to a total of $20.',
        distance: '2.4 mi', daysLeft: 30, pill: { bg: colors.pill.white, fg: colors.brand.nearbyBlue } },
      { id: 'starbucks', brand: 'Starbucks', logo: b.nearby_starbucks, color: colors.brand.nearbyGreen,
        description: 'Spend $15 or more, earn $5 back, up to 3 times (total of $15)',
        distance: '2.4 mi', daysLeft: 30, pill: { bg: colors.pill.mint, fg: '#000000' } },
      { id: 'nintendo', brand: 'Nintendo', logo: b.nearby_nintendo, color: colors.brand.nearbyPurple,
        description: 'Get 7% off on your Nintendo eShop digital gift card purchase',
        distance: '2.4 mi', daysLeft: 30, pill: { bg: colors.pill.red, fg: colors.white } },
    ],
  },
  expiringSoon: [
    { id: 'nb', brand: 'New balance', logo: b.square_newbalance, daysLeft: 20 },
    { id: 'dicks', brand: 'Dick’s', logo: b.square_dicks, daysLeft: 20 },
    { id: 'sams', brand: 'Sam\'s Club', logo: b.square_samsclub, daysLeft: 20 },
    { id: 'bootbarn', brand: 'Boot Barn', logo: b.square_bootbarn, daysLeft: 20 },
    { id: 'fivebelow', brand: 'Five Below', logo: b.square_fivebelow, daysLeft: 20 },
    { id: 'loreal', brand: 'Loreal', logo: b.square_loreal, daysLeft: 20 },
    { id: 'freepeople', brand: 'Free People', logo: b.square_freepeople, daysLeft: 20 },
    { id: 'cerave', brand: 'CeraVe', logo: b.square_cerave, daysLeft: 20 },
  ],
  treasureTrove: [
    { id: 'resy', banner: b.banner_resy, category: 'DINING', categoryColor: colors.teal, title: '$100 Resy Credit',
      description: '$50 semi-annually at U.S. Resy restaurants', card: images.cards.amex_gold_strip },
    { id: 'clear', banner: b.banner_clear, category: 'TRAVEL', categoryColor: colors.sky, title: '$209 CLEAR+ Credit',
      description: 'Skip security lines at 55+ airports using face verification.', card: images.cards.amex_green_strip },
    { id: 'uber', banner: b.banner_uber, category: 'DINING', categoryColor: colors.teal, title: '$100 Resy Credit',
      description: '$50 semi-annually at U.S. Resy restaurants', card: images.cards.amex_gold_strip_2 },
    { id: 'disney', banner: b.banner_disney, category: 'STREAMING', categoryColor: colors.sky, title: '$120 Disney Streaming Credit',
      description: '$10/mo on Disney+, Hulu & ESPN', card: images.cards.amex_blue_cash_strip },
  ],
  exploreBenefits: { text: 'Explore all the benefits from the wallet', cta: 'View all benefits' },
  recommended: [
    { id: 'sephora', brand: 'Sephora', headerColor: colors.brand.sephora, tile: b.tile_sephora, wordmark: b.wordmark_sephora, offer: '10% Cashback' },
    { id: 'walmart', brand: 'Walmart', headerColor: colors.brand.walmart, tile: b.tile_walmart, wordmark: b.wordmark_walmart, offer: '3x points' },
    { id: 'gap', brand: 'GAP', headerColor: colors.brand.gap, tile: b.tile_gap, wordmark: b.wordmark_gap, offer: '3x points' },
  ],
  moreToExplore: { title: 'There’s more to explore', subtitle: 'offer for 140 brands and more', cta: 'View All Offers' },
  bottomNav: [
    { id: 'home', label: 'home' },
    { id: 'wallet', label: 'wallet' },
    { id: 'annabeth', label: 'annabeth' },
    { id: 'travel', label: 'travel' },
    { id: 'rewards', label: 'rewards', active: true },
  ],
};
