import { apiConfig } from './config';
import { homeMock } from './mock/home';
import { getOfferDetail } from './mock/offers';
import type { HomeData, OfferDetail } from './types';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Shaped like a real REST client so swapping in a backend later is one change.
export async function getHome(): Promise<HomeData> {
  if (apiConfig.useMocks) {
    await delay(250);
    return homeMock;
  }
  const res = await fetch(`${apiConfig.baseUrl}/home`, {
    headers: { Authorization: `Bearer ${apiConfig.apiKey}` },
  });
  if (!res.ok) throw new Error(`GET /home failed: ${res.status}`);
  return res.json();
}

export async function getOffer(id: string): Promise<OfferDetail> {
  if (apiConfig.useMocks) {
    await delay(150);
    return getOfferDetail(id);
  }
  const res = await fetch(`${apiConfig.baseUrl}/offers/${id}`, { headers: { Authorization: `Bearer ${apiConfig.apiKey}` } });
  if (!res.ok) throw new Error(`GET /offers/${id} failed: ${res.status}`);
  return res.json();
}
