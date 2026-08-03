module.exports = [
"[externals]/sha256-wasm [external] (sha256-wasm, cjs, [project]/node_modules/sha256-wasm, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "server/chunks/ssr/[externals]_sha256-wasm_2162rms._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[externals]/sha256-wasm [external] (sha256-wasm, cjs, [project]/node_modules/sha256-wasm)");
    });
});
}),
];