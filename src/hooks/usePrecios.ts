import { useQuery } from '@tanstack/react-query';
import type { PreciosResponse } from '../types/crypto';

async function fetchPrecios(): Promise<PreciosResponse> {
  const url = '/api/precios';

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Error al obtener precios: ${res.status}`);

  return (await res.json()) as PreciosResponse;
}

export function usePrecios(initialData?: PreciosResponse) {
  return useQuery<PreciosResponse, Error>({
    queryKey: ['precios-crypto'],
    queryFn: fetchPrecios,
    initialData,
    refetchInterval: 30_000, // refresca cada 30 s
    staleTime: 25_000,
  });
}
