import { useLocalSearchParams } from 'expo-router';
import { OfferDetailScreen } from '@/components/offer/OfferDetailScreen';

/** Screen 2 — offer detail (Figma frame 2). Reached from any reward card: router.push(`/offer/${id}`). */
export default function OfferRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <OfferDetailScreen id={id ?? 'mcd'} />;
}
