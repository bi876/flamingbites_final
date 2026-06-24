// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // This site has no server functions or route loaders, so we prerender every
  // route to static HTML at build time and skip the Nitro server build entirely.
  // That gives us a plain dist/client folder (with index.html) that deploys
  // as a static site on Vercel/Netlify — no Node server, no serverless function needed.
  nitro: false,
  tanstackStart: {
    prerender: {
      enabled: true,
      crawlLinks: true,
    },
  },
  vite: {
    // Prerendering spins up a temporary Vite preview server to render pages
    // to static HTML. Some CI/build containers (Vercel, Netlify, sandboxes)
    // don't support binding to "::" (IPv6), so pin it to IPv4 loopback.
    server: { host: "127.0.0.1" },
    preview: { host: "127.0.0.1" },
  },
});
