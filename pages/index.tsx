import type { GetServerSideProps } from 'next';
import App from '../src/App';
import type { PreciosResponse } from '../src/types/crypto';
import {
  crearPreciosVacios,
  fetchInitialPricesFromServer,
} from '../src/lib/precios';

interface HomePageProps {
  initialPrecios: PreciosResponse;
}

export const getServerSideProps: GetServerSideProps<HomePageProps> = async () => {
  try {
    const initialPrecios = await fetchInitialPricesFromServer();
    return { props: { initialPrecios } };
  } catch {
    return { props: { initialPrecios: crearPreciosVacios() } };
  }
};

export default function HomePage({ initialPrecios }: HomePageProps) {
  return <App initialPrecios={initialPrecios} />;
}