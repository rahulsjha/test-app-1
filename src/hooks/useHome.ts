import { useEffect, useState } from 'react';
import { getHome } from '@/api/client';
import type { HomeData } from '@/api/types';

export function useHome() {
  const [data, setData] = useState<HomeData | null>(null);
  const [error, setError] = useState<Error | null>(null);
  useEffect(() => {
    let alive = true;
    getHome().then((d) => alive && setData(d)).catch((e) => alive && setError(e));
    return () => { alive = false; };
  }, []);
  return { data, error, loading: !data && !error };
}
