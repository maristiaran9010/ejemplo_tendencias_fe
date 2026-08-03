import type { NextApiRequest, NextApiResponse } from 'next';
import {
  crearPreciosVacios,
  fetchLivePricesFromServer,
} from '../../src/lib/precios';

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  try {
    const precios = await fetchLivePricesFromServer();
    res.status(200).json(precios);
  } catch {
    res.status(200).json(crearPreciosVacios());
  }
}