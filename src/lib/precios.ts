import type { CryptoSymbol, PreciosResponse } from '../types/crypto';

const SIMBOLOS: CryptoSymbol[] = ['BTC', 'ETH', 'SOL'];

const ID_COINGECKO: Record<CryptoSymbol, string> = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
  SOL: 'solana',
};

const INITIAL_PRICE_ENDPOINT =
  'https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=bitcoin';

const LIVE_PRICE_ENDPOINT =
  'https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=bitcoin,ethereum,solana&include_24hr_change=true';

interface CoinGeckoPrice {
  usd?: number;
  usd_24h_change?: number;
}

type CoinGeckoResponse = Partial<Record<string, CoinGeckoPrice>>;

function getCoinGeckoHeaders(): HeadersInit {
  return {
    'x-cg-demo-api-key': process.env.COINGECKO_API_KEY ?? '',
  };
}

function normalizarPrecios(data: CoinGeckoResponse, now: string): PreciosResponse {
  return SIMBOLOS.reduce<PreciosResponse>((acc, simbolo) => {
    const coinId = ID_COINGECKO[simbolo];
    acc[simbolo] = {
      simbolo,
      precioUSD: data[coinId]?.usd ?? 0,
      variacion24h: data[coinId]?.usd_24h_change ?? 0,
      actualizadoEn: now,
    };
    return acc;
  }, {} as PreciosResponse);
}

export function crearPreciosVacios(): PreciosResponse {
  const now = new Date().toISOString();
  return normalizarPrecios({}, now);
}

export async function fetchInitialPricesFromServer(): Promise<PreciosResponse> {
  const res = await fetch(INITIAL_PRICE_ENDPOINT, {
    headers: getCoinGeckoHeaders(),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`CoinGecko respondió ${res.status} en SSR`);
  }

  const rawData = (await res.json()) as CoinGeckoResponse;
  return normalizarPrecios(rawData, new Date().toISOString());
}

export async function fetchLivePricesFromServer(): Promise<PreciosResponse> {
  const res = await fetch(LIVE_PRICE_ENDPOINT, {
    headers: getCoinGeckoHeaders(),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`CoinGecko respondió ${res.status} en API`);
  }

  const rawData = (await res.json()) as CoinGeckoResponse;
  return normalizarPrecios(rawData, new Date().toISOString());
}
