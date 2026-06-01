# NOCTA Audio — Shopify (Dawn)

Custom Dawn theme files and store setup for [NOCTA Audio](https://nocta-audio.vercel.app/) (demo brand).

**Live Shopify store:** configure in your own Shopify admin.

## What's included

| Path | Description |
|------|-------------|
| `shopify-theme/` | Theme assets, sections, templates (`index.json`, custom Liquid) |
| `nocta-audio-products.csv` | Product catalog import |
| `nocta-catalog-home-collection.csv` | Homepage collection order (optional) |
| `INSTALACIJA-KODA.md` | Step-by-step install (BA) |
| `HOMEPAGE-SETUP-BA.md` | Homepage customize guide |
| `images/` | Product/category images |

## Quick install

1. **Online Store → Themes → Edit code**
2. Copy files from `shopify-theme/` into your Dawn theme (see `INSTALACIJA-KODA.md`)
3. **Products → Import** → `nocta-audio-products.csv`

## Custom section

`shopify-theme/sections/nocta-featured-eight.liquid` — shows 8 featured products in fixed order (no collection CSV required).

## Related repo

React/Tailwind demo storefront: separate **nocta-web** repository on Vercel.
