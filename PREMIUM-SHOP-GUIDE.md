# Premium NOCTA Shop Setup Guide

Make your demo store look like a real premium audio brand — not just a plain product grid.

---

## Will images appear on upload?

**Yes.** The CSV includes live image URLs (Pexels stock photos). When you import:

1. Shopify **automatically downloads** each image from the URL
2. Each product gets a **real product photo** (not empty)
3. Images are stored on Shopify CDN — fast and permanent

**After import, verify:** Products → open any product → Media section should show the image.

If an image fails (rare), re-import or upload manually from the `images/` folder.

---

## Step 1 — Import products (English + images)

1. **Products → Import**
2. Upload `nocta-audio-products.csv`
3. Import all 21 products

Everything is in **English**: titles, descriptions, specs, tags, types.

---

## Step 2 — Choose a premium theme

**Online Store → Themes → Explore free themes**

Best free options for audio/electronics:

| Theme | Why |
|-------|-----|
| **Dawn** (default) | Clean, modern, fast — easy to customize |
| **Craft** | Editorial feel, great for premium brands |
| **Sense** | Bold visuals, good for hero banners |

Click **Add theme** → **Publish** when ready.

---

## Step 3 — Brand colors & typography

**Online Store → Themes → Customize**

### Colors (premium dark audio brand)
- **Background:** `#0a0a0a` or `#111827`
- **Text:** `#f9fafb`
- **Accent / buttons:** `#c9a227` (gold) or `#3b82f6` (electric blue)
- **Secondary:** `#374151`

### Typography
- **Headings:** Inter, DM Sans, or Syne (bold, modern)
- **Body:** Inter or system sans-serif
- Increase heading size on homepage hero

---

## Step 4 — Homepage layout (not just a product list)

In **Theme Customize → Homepage**, add sections in this order:

### 1. Image banner (Hero)
- Full-width dark studio/lifestyle image
- Headline: **"Precision Audio. Built for Creators."**
- Subtext: **"Studio monitors, headphones, interfaces & more — engineered for professionals."**
- Button: **Shop Collection** → link to `/collections/all`

### 2. Featured collection (grid)
- Title: **"Best Sellers"**
- Collection: create "Best Sellers" (see Step 5)
- Products per row: **4**
- Enable **view all** button

### 3. Collection list (category tiles)
- Title: **"Shop by Category"**
- Add 4 collections with cover images:
  - Headphones & Earbuds
  - Studio Equipment
  - DJ & Live
  - Accessories

### 4. Image with text
- Left: product lifestyle image
- Right: **"Built for the studio. Ready for the stage."**
- Short brand story (2–3 sentences)

### 5. Multicolumn (trust badges)
Three columns:
- **Free shipping** on orders over €100
- **2-year warranty** on all products
- **Expert support** for setup & advice

### 6. Featured product
- Highlight: **NOCTA Limited Edition Audio Bundle**
- Large image + price + Add to cart

### 7. Newsletter
- **"Join the NOCTA list"** — early access & exclusive drops

---

## Step 5 — Create collections (organize catalog)

**Products → Collections → Create collection**

| Collection | Type | Products to add |
|------------|------|-----------------|
| **Best Sellers** | Manual | Headphones, Earbuds, Audio Interface, Limited Edition |
| **Headphones & Earbuds** | Manual | Headphones, Earbuds, Gaming Headset, IEM |
| **Studio Equipment** | Manual | Monitor, Interface, Mixer, Mic, Panels, DAC |
| **DJ & Live** | Manual | Turntable, DJ Controller, Subwoofer, Mixer |
| **Accessories** | Manual | Cables, Stand, Pop Filter |

For each collection: upload a **cover image** (use images from `images/` folder).

---

## Step 6 — Navigation menu

**Online Store → Navigation → Main menu**

```
Home
Shop ▼
  ├── Best Sellers
  ├── Headphones & Earbuds
  ├── Studio Equipment
  ├── DJ & Live
  └── Accessories
About
Contact
```

---

## Step 7 — Product page polish

After import, open 2–3 products and check:

- **Description** renders with headings + bullet specs ✓
- **Compare at price** shows sale badge ✓
- **Product type** and **vendor** filled ✓

Optional premium touches:
- Add **2nd image** per product (lifestyle shot from Pexels)
- Add **product video** on Limited Edition bundle
- Enable **product recommendations** in theme settings

---

## Step 8 — Store settings

**Settings → Store details**
- Store name: **NOCTA Audio**
- Contact email: your demo email

**Settings → Markets**
- Set currency to **EUR (€)**

**Settings → Policies**
- Add short Refund & Shipping policies (Shopify can generate templates)

---

## Before / After

| Plain import | Premium setup |
|--------------|---------------|
| Default homepage = product grid | Hero banner + curated collections |
| No categories | 5 organized collections |
| Generic colors | Dark brand palette + gold accent |
| Single product image | Collection cover images + featured product |
| No trust signals | Warranty / shipping / support badges |

---

## Upwork demo tip

Record your screen showing:
1. CSV import (21 products with images)
2. Theme customize — hero + collections
3. Final storefront — homepage + product page + collection page

That proves you can do **catalog setup + store design**, not just data entry.
