# Crypto Wallet en Next.js (Pages Router)

App de cartera cripto migrada a Next.js con renderizado SSR para cargar precios iniciales en servidor y evitar pantalla en blanco.

## Requisitos

- Node.js 20+
- npm

## Configurar variables de entorno

1. Crear el archivo `.env.local` en la raíz del proyecto.
2. Agregar la API key de CoinGecko:

```dotenv
COINGECKO_API_KEY=tu_api_key_de_coingecko
```

La clave se usa solo del lado servidor, enviándola en el header:

```http
x-cg-demo-api-key: process.env.COINGECKO_API_KEY
```

## Desarrollo

```bash
npm install
npm run dev
```

Abrí `http://localhost:3000`.

## Flujo SSR + hidratación

- `pages/index.tsx` usa `getServerSideProps` para obtener precio inicial de CoinGecko desde servidor.
- La consulta SSR usa el endpoint:
  `https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=bitcoin`
- Luego el cliente hidrata la UI y React Query hace polling cada 30 segundos contra `pages/api/precios.ts`.
- El endpoint API interno consulta CoinGecko en servidor para no exponer la API key al navegador.

## Hash SHA-256 con WASM

- El componente `Hash SHA-256 (WASM)` descarga una transaccion desde `/api/transaccion`.
- Espera la inicializacion del modulo con `sha256.ready()`.
- Mide el tiempo exacto de hashing con `performance.now()`.
- Imprime hash y tiempo en consola y tambien en la interfaz.

Si no tenes instalada la dependencia, agregala con:

```bash
npm install sha256-wasm
```

## Scripts

- `npm run dev`: levanta Next en modo desarrollo.
- `npm run build`: typecheck + build de producción.
- `npm run start`: ejecuta el build en producción.
- `npm run test`: corre pruebas con Vitest.
- `npm run lint`: corre ESLint.
