# NOCTA Modern Web Look — Shopify Setup

Make your Shopify store look like the **NOCTA web preview** — dark, premium, website-style (not a plain product list).

---

## Step 0 — Preview the design locally

Open in browser (double-click):

```
C:\Users\User\Desktop\Nocsta CSV\nocta-web-preview\index.html
```

This is your **design reference** — hero, categories, product grid, brand story, footer. Your Shopify shop should match this feel.

---

## Step 1 — Import products (if not done)

1. **Products → Import**
2. Upload `nocta-audio-products.csv`
3. 21 products with English descriptions + images

---

## Step 2 — Install Dawn theme

1. **Online Store → Themes**
2. **Explore free themes** → add **Dawn**
3. Click **Publish** on Dawn

---

## Step 3 — Apply NOCTA custom CSS

1. **Online Store → Themes → Customize**
2. Click **Theme settings** (gear icon, bottom left)
3. Scroll to **Custom CSS**
4. Open file `shopify-theme/nocta-custom.css`
5. **Copy all** → paste into Custom CSS box
6. **Save**

---

## Step 4 — Color scheme (exact values)

**Theme settings → Colors → Color scheme 1**

| Setting | Value |
|---------|-------|
| Background | `#050505` |
| Text | `#F5F5F5` |
| Solid button background | `#C9A227` |
| Solid button label | `#0A0A0A` |
| Outline button | `#F5F5F5` |

Apply same scheme to **Color scheme 2** for consistency.

---

## Step 5 — Typography

**Theme settings → Typography**

| Setting | Font |
|---------|------|
| Headings | **Syne** (Bold / Extra Bold) |
| Body | **Inter** (Regular) |

If Syne is not listed: use **Custom font** and add Google Fonts link in Theme settings → Custom CSS (already in nocta-custom.css).

---

## Step 6 — Homepage sections (match the web preview)

**Customize → Homepage**. Remove default sections you don't need. Add in this order:

### 1. Image banner (Hero)
- **Image:** studio/headphones photo (use from `images/` folder or Pexels)
- **Image overlay:** 60–70% dark
- **Height:** Large / Full screen
- **Heading:** `Precision Sound. Built for Creators.`
- **Text:** `Studio monitors, headphones, interfaces and more — engineered for professionals.`
- **Button 1:** `Explore Collection` → `/collections/all`
- **Button 2:** `Our Story` → scroll to image-with-text section
- **Desktop content:** Middle left
- **Mobile:** Stack

### 2. Rich text (Marquee-style tagline) — optional
- **Text:** `Studio Monitors ◆ Headphones ◆ Audio Interfaces ◆ DJ Equipment ◆ Microphones`
- Center aligned, small caps, muted color

### 3. Collection list (Shop by Category)
- **Heading:** `Shop by Category`
- **Description:** `Curated collections for every workflow.`
- **Collections:** Headphones & Earbuds, Studio Equipment, DJ & Live, Accessories
- **Columns:** 4
- **Image ratio:** Portrait or Square
- Upload cover image per collection from `images/` folder

### 4. Featured collection (Best Sellers)
- **Heading:** `Best Sellers`
- **Collection:** Best Sellers (create first — see Step 7)
- **Products per row:** 4
- **Show "View all"** button
- **Image ratio:** Square
- **Enable quick add** (optional)

### 5. Image with text (Brand story)
- **Image:** studio setup photo
- **Heading:** `Built for the studio. Ready for the stage.`
- **Text:**
  ```
  NOCTA Audio was founded on a simple belief: every creator deserves access to professional-grade sound. From home studios to live venues, our gear delivers clarity and reliability.

  We design every product with precision engineering and real-world testing — so you can focus on the music.
  ```
- **Button:** `Discover the Range` → `/collections/all`
- **Layout:** Image left, text right

### 6. Multicolumn (Trust badges)
3 columns:

| Column | Heading | Text |
|--------|---------|------|
| 1 | Free Shipping | On orders over €100 across the EU |
| 2 | 2-Year Warranty | Full coverage on every product |
| 3 | Expert Support | Setup advice from audio professionals |

### 7. Featured product
- **Product:** NOCTA Limited Edition Audio Bundle
- **Media size:** Large

### 8. Email signup (Newsletter)
- **Heading:** `Join the NOCTA List`
- **Text:** `Early access to new drops, exclusive bundles and studio tips.`

**Save** homepage.

---

## Step 7 — Create collections

**Products → Collections → Create**

| Handle | Title | Products |
|--------|-------|----------|
| best-sellers | Best Sellers | Headphones, Earbuds, Interface, Limited Edition |
| headphones-earbuds | Headphones & Earbuds | Headphones, Earbuds, Gaming, IEM |
| studio-equipment | Studio Equipment | Monitor, Interface, Mixer, Mic, DAC, Panels |
| dj-live | DJ & Live | Turntable, DJ Controller, Subwoofer |
| accessories | Accessories | Cables, Stand, Pop Filter |

Upload a **collection image** for each (from `images/` folder).

---

## Step 8 — Navigation menu

**Online Store → Navigation → Main menu**

```
Shop          → /collections/all
Collections   → (dropdown)
  Best Sellers
  Headphones & Earbuds
  Studio Equipment
  DJ & Live
  Accessories
About         → /pages/about
Contact       → /pages/contact
```

---

## Step 9 — About & Contact pages

**Online Store → Pages → Add page**

### About page title: `About NOCTA`
Body (copy-paste):
```
NOCTA Audio delivers professional-grade sound equipment for creators, engineers and artists.

From studio monitors and headphones to interfaces and DJ gear, every product is designed with precision engineering and tested in real-world conditions.

Our mission: make pro audio accessible without compromising on quality.
```

### Contact page title: `Contact`
```
Questions about products, orders or setup?

Email: support@nocta-audio.com
Response time: within 24 hours (Mon–Fri)
```

Link both pages in footer: **Customize → Footer → Add menu**.

---

## Step 10 — Logo & favicon

**Theme settings → Logo**
- Text logo: type **NOCTA** (Syne font will apply via CSS)
- Or upload minimal wordmark PNG (white text on transparent)

**Favicon:** simple "N" or headphone icon

---

## Step 11 — Final checks

| Check | Expected |
|-------|----------|
| Homepage | Dark hero + categories + products (not empty grid) |
| Product page | Image, English specs, gold price |
| Mobile | Hamburger menu, stacked sections |
| Currency | EUR in Settings → Markets |

---

## Before vs After

| Before | After (NOCTA web style) |
|--------|-------------------------|
| White default Shopify | Dark premium brand |
| Product grid only | Hero + categories + story |
| Generic fonts | Syne + Inter |
| No structure | Collections + trust badges |

---

## Upwork demo flow

1. Show `nocta-web-preview/index.html` — "this is the design target"
2. Show Shopify live store — same structure
3. Show CSV import + theme customize
4. Show product page with specs

This proves **web design + Shopify implementation**, not just data entry.
