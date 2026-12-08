import { images } from '@/assets';
import type { OfferDetail } from '../types';
import { homeMock } from './home';

const SHARED = {
  activation: { message: 'annabeth has added this reward to your card. You’re all set to use AMEX!', card: images.cards.amex_blue_md, activated: true },
  endsOn: 'Ends 06/30/2025',
  // Verbatim from Figma frame 2 (placeholder legal copy).
  terms: 'Earn 10% back as a one-time statement credit after using your enrolled eligible Card to make a single purchase in-store at Domino\'s or online at dominos.com by 4/30/2025. Limit of 1 statement credit, up to a total of $4.',
  termsLinkLabel: 'Learn More.',
  links: [
    { id: 'report', label: 'Report Inaccurate Information' },
    { id: 'claimed', label: 'Rewards Claimed & Counter' },
    { id: 'help', label: 'Help Page' },
  ],
  nextBestCards: [
    { id: 'c1', card: images.cards.amex_blue_xs, rate: '2%' },
    { id: 'c2', card: images.cards.amex_blue_xs, rate: '1%' },
  ],
};

const OFFERS: Record<string, OfferDetail> = {
  mcd: {
    id: 'mcd', brand: 'McDonald’s', category: 'Fast Food Chains', tags: '#Fries #HappyMeal #McFlurry',
    logo: images.brands.circle_mcdonalds_lg, channels: ['Online', 'In-Store'],
    title: 'Mobile Order & Pay', summary: 'Spend $15 or more, earn $5 back, up to 3 times (total of $15).',
    ...SHARED,
  },
};

/** Detail for any brand id on the home screen; McDonald's is the exact Figma frame, others are derived from home data. */
export function getOfferDetail(id: string): OfferDetail {
  if (OFFERS[id]) return OFFERS[id];
  const h = homeMock;
  const bnr = h.brandNewRewards.find((r) => r.id === id);
  if (bnr) return { id, brand: bnr.brand, category: bnr.category, tags: bnr.tags, logo: bnr.logo, logoFallback: bnr.logoFallback, channels: bnr.channels, title: bnr.title, summary: bnr.description, ...SHARED };
  const near = h.nearby.items.find((r) => r.id === id);
  const any =
    [...h.favorites, ...h.expiringSoon, ...h.monthlyHack.includedBrands].find((r) => r.id === id) ??
    [...h.popularRewards, ...h.recommended].map((r) => ({ id: r.id, brand: r.brand, logo: r.tile })).find((r) => r.id === id);
  const brand = near?.brand ?? any?.brand ?? 'Reward';
  return {
    id, brand, category: near ? 'Nearby reward' : 'Partner reward', tags: `#${brand.replace(/[^A-Za-z]/g, '')} #Rewards`,
    logo: any?.logo, logoFallback: any?.logo ? undefined : { bg: '#E60012', text: brand },
    channels: ['Online', 'In-Store'], title: near ? 'Nearby offer' : 'Exclusive offer',
    summary: near?.description ?? 'Earn rewards on eligible purchases with your linked card.', ...SHARED,
  };
}
