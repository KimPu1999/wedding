# Static deployment

Run `npm run build`. Next.js writes the deployable site to `out/`. Upload that directory to a static host. `npm run start` uses `serve out` for a local production preview. No runtime environment variables are needed. `robots.txt`/`noindex` are discoverability controls, not access control; private wedding content should not be bundled into a public static site.
