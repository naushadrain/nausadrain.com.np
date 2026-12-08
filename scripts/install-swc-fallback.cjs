const { cpSync } = require("node:fs");
const { dirname, join } = require("node:path");

// Next 16.5.1 looks for the fallback in its own wasm directory.
const compiler = "@next/swc-wasm-nodejs";
const source = dirname(require.resolve(compiler));
const nextDirectory = dirname(require.resolve("next/package.json"));
cpSync(source, join(nextDirectory, "wasm", compiler), { recursive: true });
