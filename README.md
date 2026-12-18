# TextFolio Website (`https://textfolio.app`)

Official product landing page, SEO/GEO export guides, support FAQ, and legal documentation for **TextFolio** (iOS App Store ID: `6845321718`).

Deployed on **Cloudflare Workers Static Assets** via Workers Builds (`wrangler.jsonc`).

## Commands

```bash
npm run build   # Generates public/ static site, sitemap.xml, robots.txt, and llms.txt
npm run dev     # Local preview via Wrangler
npm run check   # Build + wrangler deploy --dry-run
npm run deploy  # Deploy directly to Cloudflare Workers
```
