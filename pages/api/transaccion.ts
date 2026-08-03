import type { NextApiRequest, NextApiResponse } from 'next';
import { fetchLivePricesFromServer } from '../../src/lib/precios';

interface TransaccionApi {
  id: string;
  simbolo: 'BTC';
  tipo: 'COMPRA';
  cantidad: number;
  precioUnitario: number;
  total: number;
  fecha: string;
  fuente: string;
}

export default async function handler(_req: NextApiRequest, res: NextApiResponse<TransaccionApi>) {
  const ahora = new Date().toISOString();

  try {
    const precios = await fetchLivePricesFromServer();
    const precioBtc = precios.BTC.precioUSD;
    const cantidad = 0.015;

    res.status(200).json({
      id: `tx-${Date.now()}`,
      simbolo: 'BTC',
      tipo: 'COMPRA',
      cantidad,
      precioUnitario: precioBtc,
      total: Number((cantidad * precioBtc).toFixed(2)),
      fecha: ahora,
      fuente: 'CoinGecko',
    });
  } catch {
    // Fallback para mantener la demo funcional aunque falle la API externa.
    res.status(200).json({
      id: `tx-${Date.now()}`,
      simbolo: 'BTC',
      tipo: 'COMPRA',
      cantidad: 0.015,
      precioUnitario: 0,
      total: 0,
      fecha: ahora,
      fuente: 'CoinGecko (fallback)',
    });
  }
}