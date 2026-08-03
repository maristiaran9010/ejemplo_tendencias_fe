module.exports = [
"[project]/src/store/carteraSlice.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "comprar",
    ()=>comprar,
    "default",
    ()=>__TURBOPACK__default__export__,
    "limpiarError",
    ()=>limpiarError,
    "vender",
    ()=>vender
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$reduxjs$2f$toolkit__$5b$external$5d$__$2840$reduxjs$2f$toolkit$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$29$__ = __turbopack_context__.i("[externals]/@reduxjs/toolkit [external] (@reduxjs/toolkit, esm_import, [project]/node_modules/@reduxjs/toolkit)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$uuid__$5b$external$5d$__$28$uuid$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$uuid$29$__ = __turbopack_context__.i("[externals]/uuid [external] (uuid, esm_import, [project]/node_modules/uuid)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$reduxjs$2f$toolkit__$5b$external$5d$__$2840$reduxjs$2f$toolkit$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$uuid__$5b$external$5d$__$28$uuid$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$uuid$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$reduxjs$2f$toolkit__$5b$external$5d$__$2840$reduxjs$2f$toolkit$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$uuid__$5b$external$5d$__$28$uuid$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$uuid$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
// ── Estado inicial ─────────────────────────────────────────────────────────────
const estadoInicial = {
    balances: {
        BTC: 0,
        ETH: 0,
        SOL: 0
    },
    historial: [],
    cargando: false,
    error: null
};
// ── Helpers ───────────────────────────────────────────────────────────────────
function construirTransaccion(payload) {
    return {
        id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$uuid__$5b$external$5d$__$28$uuid$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$uuid$29$__["v4"])(),
        simbolo: payload.simbolo,
        tipo: payload.tipo,
        cantidad: payload.cantidad,
        precioUnitario: payload.precioUnitario,
        total: payload.cantidad * payload.precioUnitario,
        fecha: new Date().toISOString()
    };
}
// ── Slice ──────────────────────────────────────────────────────────────────────
const carteraSlice = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$reduxjs$2f$toolkit__$5b$external$5d$__$2840$reduxjs$2f$toolkit$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$29$__["createSlice"])({
    name: 'cartera',
    initialState: estadoInicial,
    reducers: {
        comprar (state, action) {
            const { simbolo, cantidad } = action.payload;
            state.balances[simbolo] += cantidad;
            state.historial.unshift(construirTransaccion(action.payload));
            state.error = null;
        },
        vender (state, action) {
            const { simbolo, cantidad } = action.payload;
            if (state.balances[simbolo] < cantidad) {
                state.error = `Saldo insuficiente de ${simbolo}: disponible ${state.balances[simbolo]}, solicitado ${cantidad}.`;
                return;
            }
            state.balances[simbolo] -= cantidad;
            state.historial.unshift(construirTransaccion(action.payload));
            state.error = null;
        },
        limpiarError (state) {
            state.error = null;
        }
    }
});
const { comprar, vender, limpiarError } = carteraSlice.actions;
const __TURBOPACK__default__export__ = carteraSlice.reducer;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/store/index.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "store",
    ()=>store
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$reduxjs$2f$toolkit__$5b$external$5d$__$2840$reduxjs$2f$toolkit$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$29$__ = __turbopack_context__.i("[externals]/@reduxjs/toolkit [external] (@reduxjs/toolkit, esm_import, [project]/node_modules/@reduxjs/toolkit)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/carteraSlice.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$reduxjs$2f$toolkit__$5b$external$5d$__$2840$reduxjs$2f$toolkit$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$reduxjs$2f$toolkit__$5b$external$5d$__$2840$reduxjs$2f$toolkit$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const store = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$reduxjs$2f$toolkit__$5b$external$5d$__$2840$reduxjs$2f$toolkit$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$29$__["configureStore"])({
    reducer: {
        cartera: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["default"]
    }
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/store/hooks.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "useAppDispatch",
    ()=>useAppDispatch,
    "useAppSelector",
    ()=>useAppSelector
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__ = __turbopack_context__.i("[externals]/react-redux [external] (react-redux, esm_import, [project]/node_modules/react-redux)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const useAppDispatch = ()=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__["useDispatch"])();
const useAppSelector = (selector)=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__["useSelector"])(selector);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/hooks/usePrecios.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "usePrecios",
    ()=>usePrecios
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tanstack$2f$react$2d$query__$5b$external$5d$__$2840$tanstack$2f$react$2d$query$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$29$__ = __turbopack_context__.i("[externals]/@tanstack/react-query [external] (@tanstack/react-query, esm_import, [project]/node_modules/@tanstack/react-query)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tanstack$2f$react$2d$query__$5b$external$5d$__$2840$tanstack$2f$react$2d$query$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$tanstack$2f$react$2d$query__$5b$external$5d$__$2840$tanstack$2f$react$2d$query$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
async function fetchPrecios() {
    const url = '/api/precios';
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Error al obtener precios: ${res.status}`);
    return await res.json();
}
function usePrecios(initialData) {
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$tanstack$2f$react$2d$query__$5b$external$5d$__$2840$tanstack$2f$react$2d$query$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$29$__["useQuery"])({
        queryKey: [
            'precios-crypto'
        ],
        queryFn: fetchPrecios,
        initialData,
        refetchInterval: 30_000,
        staleTime: 25_000
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/components/HashTransaccionWasm.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HashTransaccionWasm",
    ()=>HashTransaccionWasm
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
;
;
function HashTransaccionWasm() {
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [resultado, setResultado] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    async function calcularHashTransaccion() {
        setLoading(true);
        setError(null);
        try {
            const transaccionRes = await fetch('/api/transaccion');
            if (!transaccionRes.ok) {
                throw new Error(`No se pudo descargar la transaccion: ${transaccionRes.status}`);
            }
            const transaccion = await transaccionRes.json();
            const transaccionString = JSON.stringify(transaccion);
            const sha256 = (await __turbopack_context__.A("[externals]/sha256-wasm [external] (sha256-wasm, cjs, [project]/node_modules/sha256-wasm, async loader)")).default;
            await sha256.ready();
            const inicio = performance.now();
            const hash = sha256().update(transaccionString).digest('hex');
            const fin = performance.now();
            const tiempoMs = fin - inicio;
            console.log('SHA-256 transaccion:', hash);
            console.log('Tiempo de ejecucion (ms):', tiempoMs);
            setResultado({
                hash,
                tiempoMs,
                transaccionString
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error inesperado al calcular hash.');
        } finally{
            setLoading(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
        "aria-labelledby": "titulo-hash-wasm",
        className: "mt-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                id: "titulo-hash-wasm",
                className: "text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4",
                children: "Hash SHA-256 (WASM)"
            }, void 0, false, {
                fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "bg-gray-900 border border-gray-800 rounded-2xl p-5 flex flex-col gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-sm text-gray-300",
                        children: "Descarga una transaccion cripto desde la API, espera a que el modulo WASM este listo y calcula su hash SHA-256."
                    }, void 0, false, {
                        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: calcularHashTransaccion,
                        disabled: loading,
                        className: "w-full sm:w-fit px-4 py-2 rounded-lg font-semibold text-sm bg-indigo-600 hover:bg-indigo-500 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                        children: loading ? 'Calculando hash...' : 'Calcular hash de transaccion'
                    }, void 0, false, {
                        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-sm text-red-400",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                        lineNumber: 77,
                        columnNumber: 19
                    }, this),
                    resultado && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "grid gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-gray-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "font-semibold text-white",
                                        children: "Tiempo exacto:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                                        lineNumber: 82,
                                        columnNumber: 15
                                    }, this),
                                    ' ',
                                    resultado.tiempoMs.toFixed(4),
                                    " ms"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                                lineNumber: 81,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-gray-300 break-all",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "font-semibold text-white",
                                        children: "Hash SHA-256:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                                        lineNumber: 86,
                                        columnNumber: 15
                                    }, this),
                                    ' ',
                                    resultado.hash
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                                lineNumber: 85,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-gray-500 break-all",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "font-semibold",
                                        children: "Datos hasheados:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                                        lineNumber: 90,
                                        columnNumber: 15
                                    }, this),
                                    ' ',
                                    resultado.transaccionString
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/assets/buy-animation.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "v": "5.7.4",
    "fr": 30,
    "ip": 0,
    "op": 90,
    "w": 256,
    "h": 256,
    "nm": "Buy Animation",
    "ddd": 0,
    "assets": [],
    "layers": [
        {
            "ddd": 0,
            "ind": 1,
            "ty": 4,
            "nm": "Glow",
            "sr": 1,
            "ks": {
                "o": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                35
                            ],
                            "e": [
                                70
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                70
                            ],
                            "e": [
                                35
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                35
                            ],
                            "e": [
                                35
                            ]
                        }
                    ]
                },
                "r": {
                    "a": 0,
                    "k": 0
                },
                "p": {
                    "a": 0,
                    "k": [
                        128,
                        128,
                        0
                    ]
                },
                "a": {
                    "a": 0,
                    "k": [
                        0,
                        0,
                        0
                    ]
                },
                "s": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                86,
                                86,
                                100
                            ],
                            "e": [
                                100,
                                100,
                                100
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                100,
                                100,
                                100
                            ],
                            "e": [
                                86,
                                86,
                                100
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                86,
                                86,
                                100
                            ],
                            "e": [
                                86,
                                86,
                                100
                            ]
                        }
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "el",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            150,
                            150
                        ]
                    },
                    "nm": "Circle Path"
                },
                {
                    "ty": "fl",
                    "c": {
                        "a": 0,
                        "k": [
                            0.29,
                            0.941,
                            0.502,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "r": 1,
                    "nm": "Fill"
                },
                {
                    "ty": "tr",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 0
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "sk": {
                        "a": 0,
                        "k": 0
                    },
                    "sa": {
                        "a": 0,
                        "k": 0
                    },
                    "nm": "Transform"
                }
            ],
            "ip": 0,
            "op": 90,
            "st": 0,
            "bm": 0
        },
        {
            "ddd": 0,
            "ind": 2,
            "ty": 4,
            "nm": "Arrow",
            "sr": 1,
            "ks": {
                "o": {
                    "a": 0,
                    "k": 100
                },
                "r": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                -3
                            ],
                            "e": [
                                3
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                3
                            ],
                            "e": [
                                -3
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                -3
                            ],
                            "e": [
                                -3
                            ]
                        }
                    ]
                },
                "p": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                128,
                                156,
                                0
                            ],
                            "e": [
                                128,
                                148,
                                0
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                128,
                                148,
                                0
                            ],
                            "e": [
                                128,
                                156,
                                0
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                128,
                                156,
                                0
                            ],
                            "e": [
                                128,
                                156,
                                0
                            ]
                        }
                    ]
                },
                "a": {
                    "a": 0,
                    "k": [
                        0,
                        0,
                        0
                    ]
                },
                "s": {
                    "a": 0,
                    "k": [
                        100,
                        100,
                        100
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "rc",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            52,
                            52
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 14
                    },
                    "nm": "Card"
                },
                {
                    "ty": "fl",
                    "c": {
                        "a": 0,
                        "k": [
                            0.07,
                            0.106,
                            0.208,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "r": 1,
                    "nm": "Card Fill"
                },
                {
                    "ty": "st",
                    "c": {
                        "a": 0,
                        "k": [
                            0.29,
                            0.941,
                            0.502,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "w": {
                        "a": 0,
                        "k": 4
                    },
                    "lc": 2,
                    "lj": 2,
                    "ml": 4,
                    "nm": "Stroke"
                },
                {
                    "ty": "tr",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 0
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "sk": {
                        "a": 0,
                        "k": 0
                    },
                    "sa": {
                        "a": 0,
                        "k": 0
                    },
                    "nm": "Transform"
                }
            ],
            "ip": 0,
            "op": 90,
            "st": 0,
            "bm": 0
        },
        {
            "ddd": 0,
            "ind": 3,
            "ty": 4,
            "nm": "Arrow Head",
            "sr": 1,
            "ks": {
                "o": {
                    "a": 0,
                    "k": 100
                },
                "r": {
                    "a": 0,
                    "k": 0
                },
                "p": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                128,
                                154,
                                0
                            ],
                            "e": [
                                128,
                                146,
                                0
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                128,
                                146,
                                0
                            ],
                            "e": [
                                128,
                                154,
                                0
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                128,
                                154,
                                0
                            ],
                            "e": [
                                128,
                                154,
                                0
                            ]
                        }
                    ]
                },
                "a": {
                    "a": 0,
                    "k": [
                        0,
                        0,
                        0
                    ]
                },
                "s": {
                    "a": 0,
                    "k": [
                        100,
                        100,
                        100
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "sh",
                    "ks": {
                        "a": 0,
                        "k": {
                            "i": [
                                [
                                    0,
                                    0
                                ],
                                [
                                    0,
                                    0
                                ],
                                [
                                    0,
                                    0
                                ]
                            ],
                            "o": [
                                [
                                    0,
                                    0
                                ],
                                [
                                    0,
                                    0
                                ],
                                [
                                    0,
                                    0
                                ]
                            ],
                            "v": [
                                [
                                    0,
                                    -18
                                ],
                                [
                                    14,
                                    2
                                ],
                                [
                                    -14,
                                    2
                                ]
                            ],
                            "c": true
                        }
                    },
                    "nm": "Triangle"
                },
                {
                    "ty": "fl",
                    "c": {
                        "a": 0,
                        "k": [
                            0.478,
                            0.89,
                            1,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "r": 1,
                    "nm": "Fill"
                },
                {
                    "ty": "tr",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 0
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "sk": {
                        "a": 0,
                        "k": 0
                    },
                    "sa": {
                        "a": 0,
                        "k": 0
                    },
                    "nm": "Transform"
                }
            ],
            "ip": 0,
            "op": 90,
            "st": 0,
            "bm": 0
        }
    ]
};
}),
"[project]/src/assets/sell-animation.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "v": "5.7.4",
    "fr": 30,
    "ip": 0,
    "op": 90,
    "w": 256,
    "h": 256,
    "nm": "Sell Animation",
    "ddd": 0,
    "assets": [],
    "layers": [
        {
            "ddd": 0,
            "ind": 1,
            "ty": 4,
            "nm": "Glow",
            "sr": 1,
            "ks": {
                "o": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                35
                            ],
                            "e": [
                                70
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                70
                            ],
                            "e": [
                                35
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                35
                            ],
                            "e": [
                                35
                            ]
                        }
                    ]
                },
                "r": {
                    "a": 0,
                    "k": 0
                },
                "p": {
                    "a": 0,
                    "k": [
                        128,
                        128,
                        0
                    ]
                },
                "a": {
                    "a": 0,
                    "k": [
                        0,
                        0,
                        0
                    ]
                },
                "s": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                86,
                                86,
                                100
                            ],
                            "e": [
                                100,
                                100,
                                100
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                100,
                                100,
                                100
                            ],
                            "e": [
                                86,
                                86,
                                100
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                86,
                                86,
                                100
                            ],
                            "e": [
                                86,
                                86,
                                100
                            ]
                        }
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "el",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            150,
                            150
                        ]
                    },
                    "nm": "Circle Path"
                },
                {
                    "ty": "fl",
                    "c": {
                        "a": 0,
                        "k": [
                            0.961,
                            0.388,
                            0.388,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "r": 1,
                    "nm": "Fill"
                },
                {
                    "ty": "tr",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 0
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "sk": {
                        "a": 0,
                        "k": 0
                    },
                    "sa": {
                        "a": 0,
                        "k": 0
                    },
                    "nm": "Transform"
                }
            ],
            "ip": 0,
            "op": 90,
            "st": 0,
            "bm": 0
        },
        {
            "ddd": 0,
            "ind": 2,
            "ty": 4,
            "nm": "Arrow",
            "sr": 1,
            "ks": {
                "o": {
                    "a": 0,
                    "k": 100
                },
                "r": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                3
                            ],
                            "e": [
                                -3
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                -3
                            ],
                            "e": [
                                3
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                3
                            ],
                            "e": [
                                3
                            ]
                        }
                    ]
                },
                "p": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                128,
                                102,
                                0
                            ],
                            "e": [
                                128,
                                110,
                                0
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                128,
                                110,
                                0
                            ],
                            "e": [
                                128,
                                102,
                                0
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                128,
                                102,
                                0
                            ],
                            "e": [
                                128,
                                102,
                                0
                            ]
                        }
                    ]
                },
                "a": {
                    "a": 0,
                    "k": [
                        0,
                        0,
                        0
                    ]
                },
                "s": {
                    "a": 0,
                    "k": [
                        100,
                        100,
                        100
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "rc",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            52,
                            52
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 14
                    },
                    "nm": "Card"
                },
                {
                    "ty": "fl",
                    "c": {
                        "a": 0,
                        "k": [
                            0.07,
                            0.106,
                            0.208,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "r": 1,
                    "nm": "Card Fill"
                },
                {
                    "ty": "st",
                    "c": {
                        "a": 0,
                        "k": [
                            0.961,
                            0.388,
                            0.388,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "w": {
                        "a": 0,
                        "k": 4
                    },
                    "lc": 2,
                    "lj": 2,
                    "ml": 4,
                    "nm": "Stroke"
                },
                {
                    "ty": "tr",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 0
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "sk": {
                        "a": 0,
                        "k": 0
                    },
                    "sa": {
                        "a": 0,
                        "k": 0
                    },
                    "nm": "Transform"
                }
            ],
            "ip": 0,
            "op": 90,
            "st": 0,
            "bm": 0
        },
        {
            "ddd": 0,
            "ind": 3,
            "ty": 4,
            "nm": "Arrow Head",
            "sr": 1,
            "ks": {
                "o": {
                    "a": 0,
                    "k": 100
                },
                "r": {
                    "a": 0,
                    "k": 180
                },
                "p": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                128,
                                100,
                                0
                            ],
                            "e": [
                                128,
                                108,
                                0
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 45,
                            "s": [
                                128,
                                108,
                                0
                            ],
                            "e": [
                                128,
                                100,
                                0
                            ],
                            "i": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.5
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 90,
                            "s": [
                                128,
                                100,
                                0
                            ],
                            "e": [
                                128,
                                100,
                                0
                            ]
                        }
                    ]
                },
                "a": {
                    "a": 0,
                    "k": [
                        0,
                        0,
                        0
                    ]
                },
                "s": {
                    "a": 0,
                    "k": [
                        100,
                        100,
                        100
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "sh",
                    "ks": {
                        "a": 0,
                        "k": {
                            "i": [
                                [
                                    0,
                                    0
                                ],
                                [
                                    0,
                                    0
                                ],
                                [
                                    0,
                                    0
                                ]
                            ],
                            "o": [
                                [
                                    0,
                                    0
                                ],
                                [
                                    0,
                                    0
                                ],
                                [
                                    0,
                                    0
                                ]
                            ],
                            "v": [
                                [
                                    0,
                                    -18
                                ],
                                [
                                    14,
                                    2
                                ],
                                [
                                    -14,
                                    2
                                ]
                            ],
                            "c": true
                        }
                    },
                    "nm": "Triangle"
                },
                {
                    "ty": "fl",
                    "c": {
                        "a": 0,
                        "k": [
                            0.961,
                            0.388,
                            0.388,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "r": 1,
                    "nm": "Fill"
                },
                {
                    "ty": "tr",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 0
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "sk": {
                        "a": 0,
                        "k": 0
                    },
                    "sa": {
                        "a": 0,
                        "k": 0
                    },
                    "nm": "Transform"
                }
            ],
            "ip": 0,
            "op": 90,
            "st": 0,
            "bm": 0
        }
    ]
};
}),
"[project]/src/assets/loading-animation.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "v": "5.7.4",
    "fr": 30,
    "ip": 0,
    "op": 90,
    "w": 512,
    "h": 512,
    "nm": "CryptoTracker Loading",
    "ddd": 0,
    "assets": [],
    "layers": [
        {
            "ddd": 0,
            "ind": 1,
            "ty": 4,
            "nm": "Dot Left",
            "sr": 1,
            "ks": {
                "o": {
                    "a": 1,
                    "k": [
                        {
                            "t": 0,
                            "s": [
                                35
                            ],
                            "e": [
                                100
                            ],
                            "i": {
                                "x": [
                                    0.667
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.333
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 15,
                            "s": [
                                100
                            ],
                            "e": [
                                35
                            ],
                            "i": {
                                "x": [
                                    0.667
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.333
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 30,
                            "s": [
                                35
                            ],
                            "e": [
                                35
                            ]
                        }
                    ]
                },
                "r": {
                    "a": 0,
                    "k": 0
                },
                "p": {
                    "a": 0,
                    "k": [
                        192,
                        256,
                        0
                    ]
                },
                "a": {
                    "a": 0,
                    "k": [
                        0,
                        0,
                        0
                    ]
                },
                "s": {
                    "a": 0,
                    "k": [
                        100,
                        100,
                        100
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "el",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            48,
                            48
                        ]
                    },
                    "nm": "Ellipse Path 1"
                },
                {
                    "ty": "fl",
                    "c": {
                        "a": 0,
                        "k": [
                            0.478,
                            0.89,
                            1,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "r": 1,
                    "nm": "Fill 1"
                },
                {
                    "ty": "tr",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 0
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "sk": {
                        "a": 0,
                        "k": 0
                    },
                    "sa": {
                        "a": 0,
                        "k": 0
                    },
                    "nm": "Transform"
                }
            ],
            "ip": 0,
            "op": 90,
            "st": 0,
            "bm": 0
        },
        {
            "ddd": 0,
            "ind": 2,
            "ty": 4,
            "nm": "Dot Center",
            "sr": 1,
            "ks": {
                "o": {
                    "a": 1,
                    "k": [
                        {
                            "t": 5,
                            "s": [
                                35
                            ],
                            "e": [
                                100
                            ],
                            "i": {
                                "x": [
                                    0.667
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.333
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 20,
                            "s": [
                                100
                            ],
                            "e": [
                                35
                            ],
                            "i": {
                                "x": [
                                    0.667
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.333
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 35,
                            "s": [
                                35
                            ],
                            "e": [
                                35
                            ]
                        }
                    ]
                },
                "r": {
                    "a": 0,
                    "k": 0
                },
                "p": {
                    "a": 0,
                    "k": [
                        256,
                        256,
                        0
                    ]
                },
                "a": {
                    "a": 0,
                    "k": [
                        0,
                        0,
                        0
                    ]
                },
                "s": {
                    "a": 0,
                    "k": [
                        100,
                        100,
                        100
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "el",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            48,
                            48
                        ]
                    },
                    "nm": "Ellipse Path 2"
                },
                {
                    "ty": "fl",
                    "c": {
                        "a": 0,
                        "k": [
                            0.29,
                            0.941,
                            0.502,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "r": 1,
                    "nm": "Fill 2"
                },
                {
                    "ty": "tr",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 0
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "sk": {
                        "a": 0,
                        "k": 0
                    },
                    "sa": {
                        "a": 0,
                        "k": 0
                    },
                    "nm": "Transform"
                }
            ],
            "ip": 0,
            "op": 90,
            "st": 0,
            "bm": 0
        },
        {
            "ddd": 0,
            "ind": 3,
            "ty": 4,
            "nm": "Dot Right",
            "sr": 1,
            "ks": {
                "o": {
                    "a": 1,
                    "k": [
                        {
                            "t": 10,
                            "s": [
                                35
                            ],
                            "e": [
                                100
                            ],
                            "i": {
                                "x": [
                                    0.667
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.333
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 25,
                            "s": [
                                100
                            ],
                            "e": [
                                35
                            ],
                            "i": {
                                "x": [
                                    0.667
                                ],
                                "y": [
                                    1
                                ]
                            },
                            "o": {
                                "x": [
                                    0.333
                                ],
                                "y": [
                                    0
                                ]
                            }
                        },
                        {
                            "t": 40,
                            "s": [
                                35
                            ],
                            "e": [
                                35
                            ]
                        }
                    ]
                },
                "r": {
                    "a": 0,
                    "k": 0
                },
                "p": {
                    "a": 0,
                    "k": [
                        320,
                        256,
                        0
                    ]
                },
                "a": {
                    "a": 0,
                    "k": [
                        0,
                        0,
                        0
                    ]
                },
                "s": {
                    "a": 0,
                    "k": [
                        100,
                        100,
                        100
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "el",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            48,
                            48
                        ]
                    },
                    "nm": "Ellipse Path 3"
                },
                {
                    "ty": "fl",
                    "c": {
                        "a": 0,
                        "k": [
                            0.961,
                            0.623,
                            0.043,
                            1
                        ]
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "r": 1,
                    "nm": "Fill 3"
                },
                {
                    "ty": "tr",
                    "p": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            0,
                            0
                        ]
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100
                        ]
                    },
                    "r": {
                        "a": 0,
                        "k": 0
                    },
                    "o": {
                        "a": 0,
                        "k": 100
                    },
                    "sk": {
                        "a": 0,
                        "k": 0
                    },
                    "sa": {
                        "a": 0,
                        "k": 0
                    },
                    "nm": "Transform"
                }
            ],
            "ip": 0,
            "op": 90,
            "st": 0,
            "bm": 0
        }
    ]
};
}),
"[project]/src/components/GestorCartera.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "GestorCartera",
    ()=>GestorCartera
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$externals$5d2f$lottie$2d$react__$5b$external$5d$__$28$lottie$2d$react$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$lottie$2d$react$29$__ = __turbopack_context__.i("[externals]/lottie-react [external] (lottie-react, cjs, [project]/node_modules/lottie-react)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/carteraSlice.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePrecios$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/usePrecios.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HashTransaccionWasm$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/HashTransaccionWasm.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$buy$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/assets/buy-animation.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$sell$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/assets/sell-animation.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$loading$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/assets/loading-animation.json.[json].cjs [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePrecios$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePrecios$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
;
;
;
// ── Constantes ────────────────────────────────────────────────────────────────
const SIMBOLOS = [
    'BTC',
    'ETH',
    'SOL'
];
const ETIQUETA_OPERACION = {
    COMPRA: 'Comprar',
    VENTA: 'Vender'
};
const ANIMACION_OPERACION = {
    COMPRA: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$buy$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
    VENTA: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$sell$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"]
};
const COLOR_OPERACION = {
    COMPRA: 'from-emerald-500/30 via-emerald-500/10 to-transparent',
    VENTA: 'from-rose-500/30 via-rose-500/10 to-transparent'
};
function GestorCartera({ onAviso, initialPrecios }) {
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const { balances, historial, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useAppSelector"])((s)=>s.cartera);
    const { data: precios, isLoading, isError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePrecios$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["usePrecios"])(initialPrecios);
    const balanceRefs = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])([]);
    const historialRefs = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])([]);
    const [simbolo, setSimbolo] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('BTC');
    const [operacion, setOperacion] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('COMPRA');
    const [cantidad, setCantidad] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('');
    // Propagar errores del slice al callback del padre
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (error) {
            onAviso({
                tipo: 'error',
                mensaje: error
            });
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["limpiarError"])());
        }
    }, [
        error,
        dispatch,
        onAviso
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const saldos = balanceRefs.current.filter((elemento)=>elemento !== null);
        if (saldos.length > 0) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(saldos, {
                y: 30,
                opacity: 0
            }, {
                y: 0,
                opacity: 1,
                duration: 0.7,
                ease: 'power3.out',
                stagger: 0.08,
                overwrite: 'auto'
            });
        }
        const transacciones = historialRefs.current.filter((elemento)=>elemento !== null);
        if (transacciones.length > 0) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(transacciones, {
                y: 30,
                opacity: 0
            }, {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: 'power3.out',
                stagger: 0.06,
                overwrite: 'auto'
            });
        }
    }, [
        historial.length,
        precios,
        isLoading
    ]);
    const precioActual = precios?.[simbolo]?.precioUSD ?? null;
    function handleSubmit(e) {
        e.preventDefault();
        const cantidadNum = parseFloat(cantidad);
        if (!cantidadNum || cantidadNum <= 0) {
            onAviso({
                tipo: 'info',
                mensaje: 'Ingresa una cantidad válida mayor a 0.'
            });
            return;
        }
        if (precioActual === null) {
            onAviso({
                tipo: 'info',
                mensaje: 'Esperando precio de mercado. Intenta de nuevo.'
            });
            return;
        }
        const payload = {
            simbolo,
            tipo: operacion,
            cantidad: cantidadNum,
            precioUnitario: precioActual
        };
        if (operacion === 'COMPRA') {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["comprar"])(payload));
            onAviso({
                tipo: 'exito',
                mensaje: `Compra de ${cantidadNum} ${simbolo} registrada a $${precioActual.toLocaleString('es-MX')}.`
            });
        } else {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["vender"])(payload));
        // El aviso de error por saldo insuficiente llega por el useEffect de arriba
        }
        setCantidad('');
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gray-950 text-gray-100 p-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold text-white mb-8 tracking-tight",
                children: "Cartera de Criptomonedas"
            }, void 0, false, {
                fileName: "[project]/src/components/GestorCartera.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                "aria-labelledby": "titulo-saldos",
                className: "mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                        id: "titulo-saldos",
                        className: "text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4",
                        children: "Saldos"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GestorCartera.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
                        children: SIMBOLOS.map((s, index)=>{
                            const precio = precios?.[s];
                            const variacion = precio?.variacion24h ?? 0;
                            const positivo = variacion >= 0;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                ref: (elemento)=>{
                                    balanceRefs.current[index] = elemento;
                                },
                                className: "bg-gray-900 border border-gray-800 rounded-2xl p-5 flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-bold text-gray-500 tracking-widest",
                                        children: s
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 163,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "text-2xl font-semibold text-white",
                                        children: balances[s].toFixed(6)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 164,
                                        columnNumber: 17
                                    }, this),
                                    isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        "aria-label": "Cargando precios",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$lottie$2d$react__$5b$external$5d$__$28$lottie$2d$react$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$lottie$2d$react$29$__["default"], {
                                                animationData: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$loading$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
                                                loop: true,
                                                autoplay: true,
                                                style: {
                                                    width: 42,
                                                    height: 42
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 169,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "sr-only",
                                                children: "Cargando precio…"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 175,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 168,
                                        columnNumber: 19
                                    }, this),
                                    isError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "text-xs text-red-400",
                                        children: "Sin precio"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 179,
                                        columnNumber: 19
                                    }, this),
                                    precio && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "text-gray-300",
                                                children: [
                                                    "$",
                                                    precio.precioUSD.toLocaleString('es-MX', {
                                                        minimumFractionDigits: 2
                                                    })
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 183,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: positivo ? 'text-emerald-400' : 'text-red-400',
                                                children: [
                                                    positivo ? '+' : '',
                                                    variacion.toFixed(2),
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 186,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 182,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, s, true, {
                                fileName: "[project]/src/components/GestorCartera.tsx",
                                lineNumber: 156,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/GestorCartera.tsx",
                        lineNumber: 149,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GestorCartera.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                "aria-labelledby": "titulo-operacion",
                className: "mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                        id: "titulo-operacion",
                        className: "text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4",
                        children: "Nueva Operación"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GestorCartera.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "grid gap-8 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-stretch",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("form", {
                                onSubmit: handleSubmit,
                                className: "bg-gray-900 border border-gray-800 rounded-2xl p-6 flex h-full flex-col gap-5 min-w-0",
                                "aria-label": "Formulario de compra y venta de criptomonedas",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                htmlFor: "selector-simbolo",
                                                className: "text-xs text-gray-400 font-medium",
                                                children: "Cripto"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 210,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                                id: "selector-simbolo",
                                                value: simbolo,
                                                onChange: (e)=>setSimbolo(e.target.value),
                                                "aria-label": "Seleccionar criptomoneda",
                                                className: "bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500",
                                                children: SIMBOLOS.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                        value: s,
                                                        children: s
                                                    }, s, false, {
                                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                                        lineNumber: 222,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 213,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 209,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("fieldset", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("legend", {
                                                className: "text-xs text-gray-400 font-medium mb-2",
                                                children: "Tipo de operación"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 229,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex gap-3",
                                                role: "group",
                                                "aria-label": "Seleccionar tipo de operación",
                                                children: Object.keys(ETIQUETA_OPERACION).map((op)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                        className: `flex-1 text-center py-2 rounded-lg border cursor-pointer text-sm font-semibold
                      transition-colors select-none
                      ${operacion === op ? op === 'COMPRA' ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-red-600 border-red-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                type: "radio",
                                                                name: "operacion",
                                                                value: op,
                                                                checked: operacion === op,
                                                                onChange: ()=>setOperacion(op),
                                                                "aria-label": `Operación: ${ETIQUETA_OPERACION[op]}`,
                                                                className: "sr-only"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                                lineNumber: 243,
                                                                columnNumber: 21
                                                            }, this),
                                                            ETIQUETA_OPERACION[op]
                                                        ]
                                                    }, op, true, {
                                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                                        lineNumber: 232,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 230,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 228,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                htmlFor: "input-cantidad",
                                                className: "text-xs text-gray-400 font-medium",
                                                children: "Cantidad"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 260,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                id: "input-cantidad",
                                                type: "number",
                                                min: "0",
                                                step: "any",
                                                value: cantidad,
                                                onChange: (e)=>setCantidad(e.target.value),
                                                placeholder: "0.00000000",
                                                "aria-label": `Cantidad de ${simbolo} a ${ETIQUETA_OPERACION[operacion].toLowerCase()}`,
                                                className: "bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 263,
                                                columnNumber: 15
                                            }, this),
                                            precioActual !== null && cantidad && parseFloat(cantidad) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-gray-500 mt-1",
                                                "aria-live": "polite",
                                                children: [
                                                    "Total estimado: $",
                                                    (parseFloat(cantidad) * precioActual).toLocaleString('es-MX', {
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2
                                                    }),
                                                    " USD"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 276,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 259,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        disabled: isLoading || !precioActual,
                                        "aria-label": `Confirmar ${ETIQUETA_OPERACION[operacion].toLowerCase()} de ${simbolo}`,
                                        className: `w-full py-2.5 rounded-lg font-semibold text-sm transition-colors
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900
                disabled:opacity-40 disabled:cursor-not-allowed
                ${operacion === 'COMPRA' ? 'bg-emerald-600 hover:bg-emerald-500 focus:ring-emerald-500 text-white' : 'bg-red-600 hover:bg-red-500 focus:ring-red-500 text-white'}`,
                                        children: [
                                            ETIQUETA_OPERACION[operacion],
                                            " ",
                                            simbolo
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 286,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/GestorCartera.tsx",
                                lineNumber: 203,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("aside", {
                                className: `relative justify-self-end w-full h-full overflow-hidden rounded-2xl border p-4 min-h-[300px] flex flex-col justify-between ${operacion === 'COMPRA' ? 'border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-gray-900 to-gray-950' : 'border-rose-500/30 bg-gradient-to-br from-rose-500/10 via-gray-900 to-gray-950'}`,
                                "aria-label": `Animación de ${ETIQUETA_OPERACION[operacion].toLowerCase()}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: `absolute inset-0 bg-gradient-to-br ${COLOR_OPERACION[operacion]} opacity-60`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 309,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "relative z-10 flex flex-1 flex-col items-end justify-center gap-3 text-right pl-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "inline-flex self-end rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300",
                                                children: ETIQUETA_OPERACION[operacion]
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 311,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$lottie$2d$react__$5b$external$5d$__$28$lottie$2d$react$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$lottie$2d$react$29$__["default"], {
                                                animationData: ANIMACION_OPERACION[operacion],
                                                loop: true,
                                                autoplay: true,
                                                style: {
                                                    width: 150,
                                                    height: 150,
                                                    marginLeft: 'auto'
                                                }
                                            }, operacion, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 314,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "max-w-[12rem] text-sm text-gray-300 ml-auto",
                                                children: operacion === 'COMPRA' ? 'Compra arriba y a la derecha para dejar más espacio a las tarjetas.' : 'Venta arriba y a la derecha para contrastar mejor con GSAP.'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 321,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 310,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/GestorCartera.tsx",
                                lineNumber: 302,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/GestorCartera.tsx",
                        lineNumber: 202,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GestorCartera.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            historial.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                "aria-labelledby": "titulo-historial",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                        id: "titulo-historial",
                        className: "text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4",
                        children: "Historial"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GestorCartera.tsx",
                        lineNumber: 334,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "overflow-x-auto rounded-2xl border border-gray-800",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("table", {
                            className: "w-full text-sm",
                            "aria-label": "Historial de transacciones",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("thead", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tr", {
                                        className: "bg-gray-900 text-gray-500 text-xs uppercase tracking-wider",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                                className: "text-left px-4 py-3",
                                                scope: "col",
                                                children: "Fecha"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 341,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                                className: "text-left px-4 py-3",
                                                scope: "col",
                                                children: "Símbolo"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 342,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                                className: "text-left px-4 py-3",
                                                scope: "col",
                                                children: "Tipo"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 343,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                                className: "text-right px-4 py-3",
                                                scope: "col",
                                                children: "Cantidad"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 344,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                                className: "text-right px-4 py-3",
                                                scope: "col",
                                                children: "Precio"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 345,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                                className: "text-right px-4 py-3",
                                                scope: "col",
                                                children: "Total USD"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 346,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 340,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                    lineNumber: 339,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tbody", {
                                    children: historial.map((tx, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tr", {
                                            ref: (elemento)=>{
                                                historialRefs.current[i] = elemento;
                                            },
                                            className: `border-t border-gray-800 ${i % 2 === 0 ? 'bg-gray-950' : 'bg-gray-900'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3 text-gray-400",
                                                    children: new Date(tx.fecha).toLocaleString('es-MX')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                                    lineNumber: 358,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3 font-semibold text-white",
                                                    children: tx.simbolo
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                                    lineNumber: 361,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                        className: `px-2 py-0.5 rounded-full text-xs font-semibold
                          ${tx.tipo === 'COMPRA' ? 'bg-emerald-900 text-emerald-300' : 'bg-red-900 text-red-300'}`,
                                                        children: tx.tipo
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                                        lineNumber: 363,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                                    lineNumber: 362,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3 text-right text-gray-200",
                                                    children: tx.cantidad.toFixed(6)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                                    lineNumber: 370,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3 text-right text-gray-200",
                                                    children: [
                                                        "$",
                                                        tx.precioUnitario.toLocaleString('es-MX', {
                                                            minimumFractionDigits: 2
                                                        })
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                                    lineNumber: 371,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3 text-right font-semibold text-white",
                                                    children: [
                                                        "$",
                                                        tx.total.toLocaleString('es-MX', {
                                                            minimumFractionDigits: 2
                                                        })
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                                    lineNumber: 374,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, tx.id, true, {
                                            fileName: "[project]/src/components/GestorCartera.tsx",
                                            lineNumber: 351,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                    lineNumber: 349,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/GestorCartera.tsx",
                            lineNumber: 338,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/GestorCartera.tsx",
                        lineNumber: 337,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GestorCartera.tsx",
                lineNumber: 333,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HashTransaccionWasm$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["HashTransaccionWasm"], {}, void 0, false, {
                fileName: "[project]/src/components/GestorCartera.tsx",
                lineNumber: 385,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/GestorCartera.tsx",
        lineNumber: 139,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/App.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__ = __turbopack_context__.i("[externals]/react-redux [external] (react-redux, esm_import, [project]/node_modules/react-redux)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tanstack$2f$react$2d$query__$5b$external$5d$__$2840$tanstack$2f$react$2d$query$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$29$__ = __turbopack_context__.i("[externals]/@tanstack/react-query [external] (@tanstack/react-query, esm_import, [project]/node_modules/@tanstack/react-query)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$index$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/index.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GestorCartera$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/GestorCartera.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tanstack$2f$react$2d$query__$5b$external$5d$__$2840$tanstack$2f$react$2d$query$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$index$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GestorCartera$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tanstack$2f$react$2d$query__$5b$external$5d$__$2840$tanstack$2f$react$2d$query$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$index$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GestorCartera$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
function App({ initialPrecios }) {
    const [avisos, setAvisos] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [queryClient] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(()=>new __TURBOPACK__imported__module__$5b$externals$5d2f40$tanstack$2f$react$2d$query__$5b$external$5d$__$2840$tanstack$2f$react$2d$query$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$29$__["QueryClient"]());
    function handleAviso(aviso) {
        setAvisos((prev)=>[
                aviso,
                ...prev.slice(0, 4)
            ]);
        setTimeout(()=>setAvisos((prev)=>prev.slice(0, -1)), 4000);
    }
    const colorAviso = {
        exito: 'bg-emerald-800 border-emerald-600 text-emerald-100',
        error: 'bg-red-900 border-red-700 text-red-100',
        info: 'bg-indigo-900 border-indigo-700 text-indigo-100'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$index$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["store"],
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f40$tanstack$2f$react$2d$query__$5b$external$5d$__$2840$tanstack$2f$react$2d$query$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$29$__["QueryClientProvider"], {
            client: queryClient,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "fixed top-4 right-4 z-50 flex flex-col gap-2 w-80",
                    children: avisos.map((a, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: `border rounded-xl px-4 py-3 text-sm font-medium shadow-lg ${colorAviso[a.tipo]}`,
                            children: a.mensaje
                        }, i, false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 33,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GestorCartera$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["GestorCartera"], {
                    onAviso: handleAviso,
                    initialPrecios: initialPrecios
                }, void 0, false, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/App.tsx",
            lineNumber: 29,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/App.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = App;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/precios.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/pages/index.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>HomePage,
    "getServerSideProps",
    ()=>getServerSideProps
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/App.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$precios$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/precios.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const getServerSideProps = async ()=>{
    try {
        const initialPrecios = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$precios$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["fetchInitialPricesFromServer"])();
        return {
            props: {
                initialPrecios
            }
        };
    } catch  {
        return {
            props: {
                initialPrecios: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$precios$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["crearPreciosVacios"])()
            }
        };
    }
};
function HomePage({ initialPrecios }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
        initialPrecios: initialPrecios
    }, void 0, false, {
        fileName: "[project]/pages/index.tsx",
        lineNumber: 23,
        columnNumber: 10
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1mhy-_f._.js.map