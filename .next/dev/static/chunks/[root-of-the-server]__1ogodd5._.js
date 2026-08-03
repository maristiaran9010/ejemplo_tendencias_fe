(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[turbopack]/browser/dev/hmr-client/hmr-client.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/// <reference path="../../../shared/runtime/runtime-types.d.ts" />
/// <reference path="../../../shared/runtime/dev-globals.d.ts" />
/// <reference path="../../../shared/runtime/dev-protocol.d.ts" />
/// <reference path="../../../shared/runtime/dev-extensions.ts" />
__turbopack_context__.s([
    "connect",
    ()=>connect,
    "setHooks",
    ()=>setHooks,
    "subscribeToUpdate",
    ()=>subscribeToUpdate
]);
function connect({ addMessageListener, sendMessage, onUpdateError = console.error }) {
    addMessageListener((msg)=>{
        switch(msg.type){
            case 'turbopack-connected':
                handleSocketConnected(sendMessage);
                break;
            default:
                try {
                    if (Array.isArray(msg.data)) {
                        for(let i = 0; i < msg.data.length; i++){
                            handleSocketMessage(msg.data[i]);
                        }
                    } else {
                        handleSocketMessage(msg.data);
                    }
                    applyAggregatedUpdates();
                } catch (e) {
                    console.warn('[Fast Refresh] performing full reload\n\n' + "Fast Refresh will perform a full reload when you edit a file that's imported by modules outside of the React rendering tree.\n" + 'You might have a file which exports a React component but also exports a value that is imported by a non-React component file.\n' + 'Consider migrating the non-React component export to a separate file and importing it into both files.\n\n' + 'It is also possible the parent component of the component you edited is a class component, which disables Fast Refresh.\n' + 'Fast Refresh requires at least one parent function component in your React tree.');
                    onUpdateError(e);
                    location.reload();
                }
                break;
        }
    });
    const queued = globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS;
    if (queued != null && !Array.isArray(queued)) {
        throw new Error('A separate HMR handler was already registered');
    }
    globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS = {
        push: ([chunkPath, callback])=>{
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    };
    if (Array.isArray(queued)) {
        for (const [chunkPath, callback] of queued){
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    }
}
const updateCallbackSets = new Map();
function sendJSON(sendMessage, message) {
    sendMessage(JSON.stringify(message));
}
function resourceKey(resource) {
    return JSON.stringify({
        path: resource.path,
        headers: resource.headers || null
    });
}
function subscribeToUpdates(sendMessage, resource) {
    sendJSON(sendMessage, {
        type: 'turbopack-subscribe',
        ...resource
    });
    return ()=>{
        sendJSON(sendMessage, {
            type: 'turbopack-unsubscribe',
            ...resource
        });
    };
}
function handleSocketConnected(sendMessage) {
    for (const key of updateCallbackSets.keys()){
        subscribeToUpdates(sendMessage, JSON.parse(key));
    }
}
// we aggregate all pending updates until the issues are resolved
const chunkListsWithPendingUpdates = new Map();
function aggregateUpdates(msg) {
    const key = resourceKey(msg.resource);
    let aggregated = chunkListsWithPendingUpdates.get(key);
    if (aggregated) {
        aggregated.instruction = mergeChunkListUpdates(aggregated.instruction, msg.instruction);
    } else {
        chunkListsWithPendingUpdates.set(key, msg);
    }
}
function applyAggregatedUpdates() {
    if (chunkListsWithPendingUpdates.size === 0) return;
    hooks.beforeRefresh();
    for (const msg of chunkListsWithPendingUpdates.values()){
        triggerUpdate(msg);
    }
    chunkListsWithPendingUpdates.clear();
    finalizeUpdate();
}
function mergeChunkListUpdates(updateA, updateB) {
    let chunks;
    if (updateA.chunks != null) {
        if (updateB.chunks == null) {
            chunks = updateA.chunks;
        } else {
            chunks = mergeChunkListChunks(updateA.chunks, updateB.chunks);
        }
    } else if (updateB.chunks != null) {
        chunks = updateB.chunks;
    }
    let merged;
    if (updateA.merged != null) {
        if (updateB.merged == null) {
            merged = updateA.merged;
        } else {
            // Since `merged` is an array of updates, we need to merge them all into
            // one, consistent update.
            // Since there can only be `EcmascriptMergeUpdates` in the array, there is
            // no need to key on the `type` field.
            let update = updateA.merged[0];
            for(let i = 1; i < updateA.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateA.merged[i]);
            }
            for(let i = 0; i < updateB.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateB.merged[i]);
            }
            merged = [
                update
            ];
        }
    } else if (updateB.merged != null) {
        merged = updateB.merged;
    }
    return {
        type: 'ChunkListUpdate',
        chunks,
        merged
    };
}
function mergeChunkListChunks(chunksA, chunksB) {
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    return chunks;
}
function mergeChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted' || updateA.type === 'deleted' && updateB.type === 'added') {
        return undefined;
    }
    if (updateB.type === 'total') {
        // A total update replaces the entire chunk, so it supersedes any prior update.
        return updateB;
    }
    if (updateA.type === 'partial') {
        invariant(updateA.instruction, 'Partial updates are unsupported');
    }
    if (updateB.type === 'partial') {
        invariant(updateB.instruction, 'Partial updates are unsupported');
    }
    return undefined;
}
function mergeChunkListEcmascriptMergedUpdates(mergedA, mergedB) {
    const entries = mergeEcmascriptChunkEntries(mergedA.entries, mergedB.entries);
    const chunks = mergeEcmascriptChunksUpdates(mergedA.chunks, mergedB.chunks);
    return {
        type: 'EcmascriptMergedUpdate',
        entries,
        chunks
    };
}
function mergeEcmascriptChunkEntries(entriesA, entriesB) {
    return {
        ...entriesA,
        ...entriesB
    };
}
function mergeEcmascriptChunksUpdates(chunksA, chunksB) {
    if (chunksA == null) {
        return chunksB;
    }
    if (chunksB == null) {
        return chunksA;
    }
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeEcmascriptChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    if (Object.keys(chunks).length === 0) {
        return undefined;
    }
    return chunks;
}
function mergeEcmascriptChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted') {
        // These two completely cancel each other out.
        return undefined;
    }
    if (updateA.type === 'deleted' && updateB.type === 'added') {
        const added = [];
        const deleted = [];
        const deletedModules = new Set(updateA.modules ?? []);
        const addedModules = new Set(updateB.modules ?? []);
        for (const moduleId of addedModules){
            if (!deletedModules.has(moduleId)) {
                added.push(moduleId);
            }
        }
        for (const moduleId of deletedModules){
            if (!addedModules.has(moduleId)) {
                deleted.push(moduleId);
            }
        }
        if (added.length === 0 && deleted.length === 0) {
            return undefined;
        }
        return {
            type: 'partial',
            added,
            deleted
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'partial') {
        const added = new Set([
            ...updateA.added ?? [],
            ...updateB.added ?? []
        ]);
        const deleted = new Set([
            ...updateA.deleted ?? [],
            ...updateB.deleted ?? []
        ]);
        if (updateB.added != null) {
            for (const moduleId of updateB.added){
                deleted.delete(moduleId);
            }
        }
        if (updateB.deleted != null) {
            for (const moduleId of updateB.deleted){
                added.delete(moduleId);
            }
        }
        return {
            type: 'partial',
            added: [
                ...added
            ],
            deleted: [
                ...deleted
            ]
        };
    }
    if (updateA.type === 'added' && updateB.type === 'partial') {
        const modules = new Set([
            ...updateA.modules ?? [],
            ...updateB.added ?? []
        ]);
        for (const moduleId of updateB.deleted ?? []){
            modules.delete(moduleId);
        }
        return {
            type: 'added',
            modules: [
                ...modules
            ]
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'deleted') {
        // We could eagerly return `updateB` here, but this would potentially be
        // incorrect if `updateA` has added modules.
        const modules = new Set(updateB.modules ?? []);
        if (updateA.added != null) {
            for (const moduleId of updateA.added){
                modules.delete(moduleId);
            }
        }
        return {
            type: 'deleted',
            modules: [
                ...modules
            ]
        };
    }
    // Any other update combination is invalid.
    return undefined;
}
function invariant(_, message) {
    throw new Error(`Invariant: ${message}`);
}
const CRITICAL = [
    'bug',
    'error',
    'fatal'
];
function compareByList(list, a, b) {
    const aI = list.indexOf(a) + 1 || list.length;
    const bI = list.indexOf(b) + 1 || list.length;
    return aI - bI;
}
const chunksWithIssues = new Map();
function emitIssues() {
    const issues = [];
    const deduplicationSet = new Set();
    for (const [_, chunkIssues] of chunksWithIssues){
        for (const chunkIssue of chunkIssues){
            if (deduplicationSet.has(chunkIssue.formatted)) continue;
            issues.push(chunkIssue);
            deduplicationSet.add(chunkIssue.formatted);
        }
    }
    sortIssues(issues);
    hooks.issues(issues);
}
function handleIssues(msg) {
    const key = resourceKey(msg.resource);
    let hasCriticalIssues = false;
    for (const issue of msg.issues){
        if (CRITICAL.includes(issue.severity)) {
            hasCriticalIssues = true;
        }
    }
    if (msg.issues.length > 0) {
        chunksWithIssues.set(key, msg.issues);
    } else if (chunksWithIssues.has(key)) {
        chunksWithIssues.delete(key);
    }
    emitIssues();
    return hasCriticalIssues;
}
const SEVERITY_ORDER = [
    'bug',
    'fatal',
    'error',
    'warning',
    'info',
    'log'
];
const CATEGORY_ORDER = [
    'parse',
    'resolve',
    'code generation',
    'rendering',
    'typescript',
    'other'
];
function sortIssues(issues) {
    issues.sort((a, b)=>{
        const first = compareByList(SEVERITY_ORDER, a.severity, b.severity);
        if (first !== 0) return first;
        return compareByList(CATEGORY_ORDER, a.category, b.category);
    });
}
const hooks = {
    beforeRefresh: ()=>{},
    refresh: ()=>{},
    buildOk: ()=>{},
    issues: (_issues)=>{}
};
function setHooks(newHooks) {
    Object.assign(hooks, newHooks);
}
function handleSocketMessage(msg) {
    sortIssues(msg.issues);
    handleIssues(msg);
    switch(msg.type){
        case 'issues':
            break;
        case 'partial':
            // aggregate updates
            aggregateUpdates(msg);
            break;
        default:
            // run single update
            const runHooks = chunkListsWithPendingUpdates.size === 0;
            if (runHooks) hooks.beforeRefresh();
            triggerUpdate(msg);
            if (runHooks) finalizeUpdate();
            break;
    }
}
function finalizeUpdate() {
    hooks.refresh();
    hooks.buildOk();
    // This is used by the Next.js integration test suite to notify it when HMR
    // updates have been completed.
    // TODO: Only run this in test environments (gate by `process.env.__NEXT_TEST_MODE`)
    if (globalThis.__NEXT_HMR_CB) {
        globalThis.__NEXT_HMR_CB();
        globalThis.__NEXT_HMR_CB = null;
    }
}
function subscribeToChunkUpdate(chunkListPath, sendMessage, callback) {
    return subscribeToUpdate({
        path: chunkListPath
    }, sendMessage, callback);
}
function subscribeToUpdate(resource, sendMessage, callback) {
    const key = resourceKey(resource);
    let callbackSet;
    const existingCallbackSet = updateCallbackSets.get(key);
    if (!existingCallbackSet) {
        callbackSet = {
            callbacks: new Set([
                callback
            ]),
            unsubscribe: subscribeToUpdates(sendMessage, resource)
        };
        updateCallbackSets.set(key, callbackSet);
    } else {
        existingCallbackSet.callbacks.add(callback);
        callbackSet = existingCallbackSet;
    }
    return ()=>{
        callbackSet.callbacks.delete(callback);
        if (callbackSet.callbacks.size === 0) {
            callbackSet.unsubscribe();
            updateCallbackSets.delete(key);
        }
    };
}
function triggerUpdate(msg) {
    const key = resourceKey(msg.resource);
    const callbackSet = updateCallbackSets.get(key);
    if (!callbackSet) {
        return;
    }
    for (const callback of callbackSet.callbacks){
        callback(msg);
    }
    if (msg.type === 'notFound') {
        // This indicates that the resource which we subscribed to either does not exist or
        // has been deleted. In either case, we should clear all update callbacks, so if a
        // new subscription is created for the same resource, it will send a new "subscribe"
        // message to the server.
        // No need to send an "unsubscribe" message to the server, it will have already
        // dropped the update stream before sending the "notFound" message.
        updateCallbackSets.delete(key);
    }
}
}),
"[project]/src/store/carteraSlice.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$v4$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__ = __turbopack_context__.i("[project]/node_modules/uuid/dist/v4.js [client] (ecmascript) <export default as v4>");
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
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$v4$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
        simbolo: payload.simbolo,
        tipo: payload.tipo,
        cantidad: payload.cantidad,
        precioUnitario: payload.precioUnitario,
        total: payload.cantidad * payload.precioUnitario,
        fecha: new Date().toISOString()
    };
}
// ── Slice ──────────────────────────────────────────────────────────────────────
const carteraSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/index.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "store",
    ()=>store
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/carteraSlice.ts [client] (ecmascript)");
;
;
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
    reducer: {
        cartera: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["default"]
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/hooks.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAppDispatch",
    ()=>useAppDispatch,
    "useAppSelector",
    ()=>useAppSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
const useAppDispatch = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["useDispatch"])();
};
_s(useAppDispatch, "jI3HA1r1Cumjdbu14H7G+TUj798=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["useDispatch"]
    ];
});
const useAppSelector = (selector)=>{
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["useSelector"])(selector);
};
_s1(useAppSelector, "nKHvd/QB6hocKEk0fSJoSYcCyR8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["useSelector"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/usePrecios.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePrecios",
    ()=>usePrecios
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
async function fetchPrecios() {
    const url = '/api/precios';
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Error al obtener precios: ${res.status}`);
    return await res.json();
}
function usePrecios(initialData) {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'precios-crypto'
        ],
        queryFn: fetchPrecios,
        initialData,
        refetchInterval: 30_000,
        staleTime: 25_000
    });
}
_s(usePrecios, "4ZpngI1uv+Uo3WQHEZmTQ5FNM+k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/HashTransaccionWasm.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HashTransaccionWasm",
    ()=>HashTransaccionWasm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
function HashTransaccionWasm() {
    _s();
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [resultado, setResultado] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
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
            const sha256 = (await __turbopack_context__.A("[project]/node_modules/sha256-wasm/index.js [client] (ecmascript, async loader)")).default;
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-labelledby": "titulo-hash-wasm",
        className: "mt-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "titulo-hash-wasm",
                className: "text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4",
                children: "Hash SHA-256 (WASM)"
            }, void 0, false, {
                fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gray-900 border border-gray-800 rounded-2xl p-5 flex flex-col gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-gray-300",
                        children: "Descarga una transaccion cripto desde la API, espera a que el modulo WASM este listo y calcula su hash SHA-256."
                    }, void 0, false, {
                        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-red-400",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/src/components/HashTransaccionWasm.tsx",
                        lineNumber: 77,
                        columnNumber: 19
                    }, this),
                    resultado && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-300 break-all",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-500 break-all",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
_s(HashTransaccionWasm, "lQIajohB7xSG/55Lvy66Y28SDjk=");
_c = HashTransaccionWasm;
var _c;
__turbopack_context__.k.register(_c, "HashTransaccionWasm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/assets/buy-animation.json.[json].cjs [client] (ecmascript)", ((__turbopack_context__, module, exports) => {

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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/assets/sell-animation.json.[json].cjs [client] (ecmascript)", ((__turbopack_context__, module, exports) => {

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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/assets/loading-animation.json.[json].cjs [client] (ecmascript)", ((__turbopack_context__, module, exports) => {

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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/GestorCartera.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GestorCartera",
    ()=>GestorCartera
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lottie-react/build/index.umd.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/carteraSlice.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePrecios$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/usePrecios.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HashTransaccionWasm$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/HashTransaccionWasm.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$buy$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/assets/buy-animation.json.[json].cjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$sell$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/assets/sell-animation.json.[json].cjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$loading$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/assets/loading-animation.json.[json].cjs [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
    COMPRA: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$buy$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$client$5d$__$28$ecmascript$29$__["default"],
    VENTA: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$sell$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$client$5d$__$28$ecmascript$29$__["default"]
};
const COLOR_OPERACION = {
    COMPRA: 'from-emerald-500/30 via-emerald-500/10 to-transparent',
    VENTA: 'from-rose-500/30 via-rose-500/10 to-transparent'
};
function GestorCartera({ onAviso, initialPrecios }) {
    _s();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const { balances, historial, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "GestorCartera.useAppSelector": (s)=>s.cartera
    }["GestorCartera.useAppSelector"]);
    const { data: precios, isLoading, isError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePrecios$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["usePrecios"])(initialPrecios);
    const balanceRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const historialRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const [simbolo, setSimbolo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('BTC');
    const [operacion, setOperacion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('COMPRA');
    const [cantidad, setCantidad] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    // Propagar errores del slice al callback del padre
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GestorCartera.useEffect": ()=>{
            if (error) {
                onAviso({
                    tipo: 'error',
                    mensaje: error
                });
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["limpiarError"])());
            }
        }
    }["GestorCartera.useEffect"], [
        error,
        dispatch,
        onAviso
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GestorCartera.useEffect": ()=>{
            const saldos = balanceRefs.current.filter({
                "GestorCartera.useEffect.saldos": (elemento)=>elemento !== null
            }["GestorCartera.useEffect.saldos"]);
            if (saldos.length > 0) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(saldos, {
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
            const transacciones = historialRefs.current.filter({
                "GestorCartera.useEffect.transacciones": (elemento)=>elemento !== null
            }["GestorCartera.useEffect.transacciones"]);
            if (transacciones.length > 0) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(transacciones, {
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
        }
    }["GestorCartera.useEffect"], [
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
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["comprar"])(payload));
            onAviso({
                tipo: 'exito',
                mensaje: `Compra de ${cantidadNum} ${simbolo} registrada a $${precioActual.toLocaleString('es-MX')}.`
            });
        } else {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$carteraSlice$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["vender"])(payload));
        // El aviso de error por saldo insuficiente llega por el useEffect de arriba
        }
        setCantidad('');
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gray-950 text-gray-100 p-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold text-white mb-8 tracking-tight",
                children: "Cartera de Criptomonedas"
            }, void 0, false, {
                fileName: "[project]/src/components/GestorCartera.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "titulo-saldos",
                className: "mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "titulo-saldos",
                        className: "text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4",
                        children: "Saldos"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GestorCartera.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
                        children: SIMBOLOS.map((s, index)=>{
                            const precio = precios?.[s];
                            const variacion = precio?.variacion24h ?? 0;
                            const positivo = variacion >= 0;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: (elemento)=>{
                                    balanceRefs.current[index] = elemento;
                                },
                                className: "bg-gray-900 border border-gray-800 rounded-2xl p-5 flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-bold text-gray-500 tracking-widest",
                                        children: s
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 163,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-2xl font-semibold text-white",
                                        children: balances[s].toFixed(6)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 164,
                                        columnNumber: 17
                                    }, this),
                                    isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        "aria-label": "Cargando precios",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                                animationData: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$loading$2d$animation$2e$json$2e5b$json$5d2e$cjs__$5b$client$5d$__$28$ecmascript$29$__["default"],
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                    isError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs text-red-400",
                                        children: "Sin precio"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 179,
                                        columnNumber: 19
                                    }, this),
                                    precio && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "titulo-operacion",
                className: "mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "titulo-operacion",
                        className: "text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4",
                        children: "Nueva Operación"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GestorCartera.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-8 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-stretch",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleSubmit,
                                className: "bg-gray-900 border border-gray-800 rounded-2xl p-6 flex h-full flex-col gap-5 min-w-0",
                                "aria-label": "Formulario de compra y venta de criptomonedas",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "selector-simbolo",
                                                className: "text-xs text-gray-400 font-medium",
                                                children: "Cripto"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 210,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                id: "selector-simbolo",
                                                value: simbolo,
                                                onChange: (e)=>setSimbolo(e.target.value),
                                                "aria-label": "Seleccionar criptomoneda",
                                                className: "bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500",
                                                children: SIMBOLOS.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                                className: "text-xs text-gray-400 font-medium mb-2",
                                                children: "Tipo de operación"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 229,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-3",
                                                role: "group",
                                                "aria-label": "Seleccionar tipo de operación",
                                                children: Object.keys(ETIQUETA_OPERACION).map((op)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: `flex-1 text-center py-2 rounded-lg border cursor-pointer text-sm font-semibold
                      transition-colors select-none
                      ${operacion === op ? op === 'COMPRA' ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-red-600 border-red-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "input-cantidad",
                                                className: "text-xs text-gray-400 font-medium",
                                                children: "Cantidad"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 260,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                                            precioActual !== null && cantidad && parseFloat(cantidad) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                                className: `relative justify-self-end w-full h-full overflow-hidden rounded-2xl border p-4 min-h-[300px] flex flex-col justify-between ${operacion === 'COMPRA' ? 'border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-gray-900 to-gray-950' : 'border-rose-500/30 bg-gradient-to-br from-rose-500/10 via-gray-900 to-gray-950'}`,
                                "aria-label": `Animación de ${ETIQUETA_OPERACION[operacion].toLowerCase()}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `absolute inset-0 bg-gradient-to-br ${COLOR_OPERACION[operacion]} opacity-60`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/GestorCartera.tsx",
                                        lineNumber: 309,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative z-10 flex flex-1 flex-col items-end justify-center gap-3 text-right pl-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "inline-flex self-end rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300",
                                                children: ETIQUETA_OPERACION[operacion]
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 311,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            historial.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "titulo-historial",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "titulo-historial",
                        className: "text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4",
                        children: "Historial"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GestorCartera.tsx",
                        lineNumber: 334,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "overflow-x-auto rounded-2xl border border-gray-800",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                            className: "w-full text-sm",
                            "aria-label": "Historial de transacciones",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "bg-gray-900 text-gray-500 text-xs uppercase tracking-wider",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                className: "text-left px-4 py-3",
                                                scope: "col",
                                                children: "Fecha"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 341,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                className: "text-left px-4 py-3",
                                                scope: "col",
                                                children: "Símbolo"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 342,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                className: "text-left px-4 py-3",
                                                scope: "col",
                                                children: "Tipo"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 343,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                className: "text-right px-4 py-3",
                                                scope: "col",
                                                children: "Cantidad"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 344,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                className: "text-right px-4 py-3",
                                                scope: "col",
                                                children: "Precio"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/GestorCartera.tsx",
                                                lineNumber: 345,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                    children: historial.map((tx, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            ref: (elemento)=>{
                                                historialRefs.current[i] = elemento;
                                            },
                                            className: `border-t border-gray-800 ${i % 2 === 0 ? 'bg-gray-950' : 'bg-gray-900'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3 text-gray-400",
                                                    children: new Date(tx.fecha).toLocaleString('es-MX')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                                    lineNumber: 358,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3 font-semibold text-white",
                                                    children: tx.simbolo
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                                    lineNumber: 361,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "px-4 py-3 text-right text-gray-200",
                                                    children: tx.cantidad.toFixed(6)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/GestorCartera.tsx",
                                                    lineNumber: 370,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HashTransaccionWasm$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["HashTransaccionWasm"], {}, void 0, false, {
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
_s(GestorCartera, "lMfh8iw0eXDqDdfVtIhVAZMjusg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePrecios$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["usePrecios"]
    ];
});
_c = GestorCartera;
var _c;
__turbopack_context__.k.register(_c, "GestorCartera");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/App.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/query-core/build/modern/queryClient.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$index$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/index.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GestorCartera$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/GestorCartera.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
function App({ initialPrecios }) {
    _s();
    const [avisos, setAvisos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [queryClient] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "App.useState": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$client$5d$__$28$ecmascript$29$__["QueryClient"]()
    }["App.useState"]);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$index$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["store"],
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$client$5d$__$28$ecmascript$29$__["QueryClientProvider"], {
            client: queryClient,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "fixed top-4 right-4 z-50 flex flex-col gap-2 w-80",
                    children: avisos.map((a, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GestorCartera$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["GestorCartera"], {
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
_s(App, "uQ4KDgrb+BSxFwIQ1iP0PQuLPcI=");
_c = App;
const __TURBOPACK__default__export__ = App;
var _c;
__turbopack_context__.k.register(_c, "App");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/pages/index.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__N_SSP",
    ()=>__N_SSP,
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/App.tsx [client] (ecmascript)");
;
;
var __N_SSP = true;
function HomePage({ initialPrecios }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
        initialPrecios: initialPrecios
    }, void 0, false, {
        fileName: "[project]/pages/index.tsx",
        lineNumber: 23,
        columnNumber: 10
    }, this);
}
_c = HomePage;
var _c;
__turbopack_context__.k.register(_c, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[next]/entry/page-loader.ts { PAGE => \"[project]/pages/index.tsx [client] (ecmascript)\" } [client] (ecmascript)", ((__turbopack_context__, module, exports) => {

const PAGE_PATH = "/";
(window.__NEXT_P = window.__NEXT_P || []).push([
    PAGE_PATH,
    ()=>{
        return __turbopack_context__.r("[project]/pages/index.tsx [client] (ecmascript)");
    }
]);
// @ts-expect-error module.hot exists
if ("TURBOPACK compile-time truthy", 1) {
    // @ts-expect-error module.hot exists
    module.hot.dispose(function() {
        window.__NEXT_P.push([
            PAGE_PATH
        ]);
    });
}
}),
"[hmr-entry]/hmr-entry.js { ENTRY => \"[project]/pages/index\" }", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.r("[next]/entry/page-loader.ts { PAGE => \"[project]/pages/index.tsx [client] (ecmascript)\" } [client] (ecmascript)");
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__1ogodd5._.js.map