(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/node_modules/tailwindcss/node_modules/jiti/lib/index.js [client] (ecmascript)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
function onError(err) {
    throw err; /* ↓ Check stack trace ↓ */ 
}
module.exports = function jiti(filename, opts) {
    const jiti = __turbopack_context__.r("[project]/node_modules/tailwindcss/node_modules/jiti/dist/jiti.js [client] (ecmascript)");
    opts = {
        onError,
        ...opts
    };
    if (!opts.transform) {
        opts.transform = __turbopack_context__.r("[project]/node_modules/tailwindcss/node_modules/jiti/dist/babel.js [client] (ecmascript)");
    }
    return jiti(filename, opts);
};
}}),
}]);

//# sourceMappingURL=59749_jiti_lib_index_5e0e079a.js.map