module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/lib/precios.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "crearPreciosVacios",
    ()=>crearPreciosVacios,
    "fetchInitialPricesFromServer",
    ()=>fetchInitialPricesFromServer,
    "fetchLivePricesFromServer",
    ()=>fetchLivePricesFromServer
]);
const SIMBOLOS = [
    'BTC',
    'ETH',
    'SOL'
];
const ID_COINGECKO = {
    BTC: 'bitcoin',
    ETH: 'ethereum',
    SOL: 'solana'
};
const INITIAL_PRICE_ENDPOINT = 'https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=bitcoin';
const LIVE_PRICE_ENDPOINT = 'https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=bitcoin,ethereum,solana&include_24hr_change=true';
function getCoinGeckoHeaders() {
    return {
        'x-cg-demo-api-key': process.env.COINGECKO_API_KEY ?? ''
    };
}
function normalizarPrecios(data, now) {
    return SIMBOLOS.reduce((acc, simbolo)=>{
        const coinId = ID_COINGECKO[simbolo];
        acc[simbolo] = {
            simbolo,
            precioUSD: data[coinId]?.usd ?? 0,
            variacion24h: data[coinId]?.usd_24h_change ?? 0,
            actualizadoEn: now
        };
        return acc;
    }, {});
}
function crearPreciosVacios() {
    const now = new Date().toISOString();
    return normalizarPrecios({}, now);
}
async function fetchInitialPricesFromServer() {
    const res = await fetch(INITIAL_PRICE_ENDPOINT, {
        headers: getCoinGeckoHeaders(),
        cache: 'no-store'
    });
    if (!res.ok) {
        throw new Error(`CoinGecko respondió ${res.status} en SSR`);
    }
    const rawData = await res.json();
    return normalizarPrecios(rawData, new Date().toISOString());
}
async function fetchLivePricesFromServer() {
    const res = await fetch(LIVE_PRICE_ENDPOINT, {
        headers: getCoinGeckoHeaders(),
        cache: 'no-store'
    });
    if (!res.ok) {
        throw new Error(`CoinGecko respondió ${res.status} en API`);
    }
    const rawData = await res.json();
    return normalizarPrecios(rawData, new Date().toISOString());
}
}),
"[project]/pages/api/transaccion.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$precios$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/precios.ts [api] (ecmascript)");
;
async function handler(_req, res) {
    const ahora = new Date().toISOString();
    try {
        const precios = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$precios$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["fetchLivePricesFromServer"])();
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
            fuente: 'CoinGecko'
        });
    } catch  {
        // Fallback para mantener la demo funcional aunque falle la API externa.
        res.status(200).json({
            id: `tx-${Date.now()}`,
            simbolo: 'BTC',
            tipo: 'COMPRA',
            cantidad: 0.015,
            precioUnitario: 0,
            total: 0,
            fecha: ahora,
            fuente: 'CoinGecko (fallback)'
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1-xd58f._.js.map