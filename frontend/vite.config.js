export default {
  build: { assetsInlineLimit: 0, outDir: "../public", emptyOutDir: true },
  server: { host: "127.0.0.1", proxy: { "/api": "http://127.0.0.1:5050" } },
};
