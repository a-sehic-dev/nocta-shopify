# NOCTA Audio — Kompletna homepage & branding postavka

Sve copy-paste tekstove i korake za premium shop. **Proizvodi ostaju isti.**

---

## A) Store ime & branding (5 min)

### Settings → Store details
| Polje | Vrijednost |
|-------|------------|
| Store name | **NOCTA Audio** |
| Contact email | support@nocta-audio.com |

### Customize → Theme settings → Logo
- **Logo text:** `NOCTA AUDIO` (CSS već radi zlatni gradient)
- Ili upload PNG wordmark ako imaš

### Customize → Theme settings → Colors (SVE scheme 1–5)
| Polje | Vrijednost |
|-------|------------|
| Background | `#050505` |
| Text | `#F5F5F5` |
| Button | `#C9A227` |
| Button label | `#0A0A0A` |

### Settings → Markets → Currency → **USD**

---

## B) Announcement bar — zamijeni "Welcome to our store"

**Customize → Announcement bar** (ili Header → Announcement)

**Tekst (rotacija 1):**
```
Free shipping on orders over $100 · 2-year warranty included
```

**Tekst (rotacija 2 — ako podržava više poruka):**
```
Premium audio gear for creators · New NOCTA drops every season
```

**Tekst (rotacija 3):**
```
Studio headphones · Speakers · Microphones · DAC & accessories
```

Uključi: **Show on homepage** + **Show on collection pages**

---

## C) Import kolekcije za homepage (isti proizvodi kao katalog)

**Products → Import** → upload:
```
nocta-catalog-home-collection.csv
```

Kreira kolekciju **Catalog Home** — svih 30 proizvoda, različit redoslijed (ne samo Air earbuds).

---

## D) Homepage sekcije — redoslijed od gore prema dolje

**Customize → Homepage** — obriši prazan prostor, dodaj sekcije OVIM REDOM:

---

### 1. Image banner (HERO) — popunjava crnu prazninu

| Postavka | Vrijednost |
|----------|------------|
| Image | Upload `images/studio-pro.jpg` ili headphones sliku |
| Image overlay | **70%** dark |
| Height | **Large** |
| Heading | `Sound That Moves You` |
| Text | `Discover studio-quality headphones, speakers and microphones crafted for audiophiles who refuse to compromise.` |
| Button 1 label | `Shop Collection` |
| Button 1 link | `/collections/all` |
| Button 2 label | `Our Story` |
| Button 2 link | `#shopify-section-template--*` (ili scroll do Image with text) |
| Desktop content | Middle left |
| Color scheme | Scheme 1 |

---

### 2. Rich text (tagline traka)

| Postavka | Vrijednost |
|----------|------------|
| Heading | *(prazno)* |
| Text | `Headphones ◆ Earbuds ◆ Speakers ◆ Microphones ◆ DAC & Accessories` |
| Alignment | Center |
| Font size | Small |

---

### 3. Collection list — Shop by Category

| Postavka | Vrijednost |
|----------|------------|
| Heading | `Shop by Category` |
| Description | `Curated collections for every workflow — studio, stage and everyday listening.` |
| Collections | Dodaj 5: Headphones, Earbuds, Speakers, Microphones, Accessories |
| Columns | **5** (desktop) |
| Image ratio | Portrait |

**Napravi kolekcije** (Products → Collections) ako nemaš:
- `headphones` — dodaj Studio Pro, Reference X1, Midnight, Elite ANC, Aurora, Cloud Nine
- `earbuds` — Air Elite, Air Pro, Air Lite, Air Max, Air Sport, Air Fit
- `speakers` — Sound Tower, Home Max, Mini Boom, Party Box, Pocket Blast, Beach Boom
- `microphones` — Podcaster Pro, Stream Mic, Studio Vocal, USB Condenser, Interview Kit, Voice Over
- `accessories` — DAC Pro, Headphone Amp, cables, Ear Cushions, Carry Case

Upload cover sliku po kategoriji iz `images/` foldera.

---

### 4. Featured collection — GLAVNA GRID (katalog na početnoj)

| Postavka | Vrijednost |
|----------|------------|
| Heading | `Trending Now` |
| Description | `Our most popular gear — same catalog, hand-picked for the homepage.` |
| Collection | **Catalog Home** |
| Products to show | **30** (ili 12 + View all) |
| Sort | **Manually** (Manual) |
| Products per row | **4** |
| Show "View all" | **Yes** → `/collections/all` |
| Enable quick add | Optional |
| Image ratio | Square |

**Ovo zamjenjuje "Featured products" sa istim proizvodima kao katalog, ali u boljem redoslijedu.**

---

### 5. Multicolumn — Trust badges (4 kolone)

| # | Heading | Text |
|---|---------|------|
| 1 | Free Shipping | On all orders over $100 worldwide |
| 2 | 2-Year Warranty | Full coverage on every NOCTA product |
| 3 | Easy Returns | 30-day money-back guarantee |
| 4 | Long Battery | Up to 40 hours playback on select models |

Columns: **4** · Color scheme: dark

---

### 6. Image with text — Brand story

| Postavka | Vrijednost |
|----------|------------|
| Image | `images/dac-amp.jpg` ili studio setup |
| Heading | `The NOCTA Experience` |
| Text | `NOCTA Audio was founded on a simple belief: every creator deserves access to professional-grade sound. From home studios to live venues, our gear delivers clarity, reliability and style.` |
| Button | `Explore the Range` → `/collections/all` |
| Layout | Image left, text right |

---

### 7. Multicolumn — Stats (social proof)

| # | Heading | Text |
|---|---------|------|
| 1 | 50K+ | Happy customers worldwide |
| 2 | 4.9 ★ | Average product rating |
| 3 | 24h | Fast shipping on in-stock items |
| 4 | 30 | Products in the NOCTA catalog |

---

### 8. Featured product — hero proizvod

| Postavka | Vrijednost |
|----------|------------|
| Product | **NOCTA Studio Pro** |
| Heading | `Flagship Sound` |
| Text | `Our best-selling studio headphones — ANC, 40-hour battery, Hi-Res Audio certified.` |
| Media size | Large |

---

### 9. Email signup — Newsletter

| Postavka | Vrijednost |
|----------|------------|
| Heading | `Join the NOCTA Family` |
| Text | `Subscribe for exclusive deals, new product launches and audio tips from our team.` |
| Button | `Subscribe` |

---

### 10. (Opciono) Blog / Journal teaser

Heading: `From the Journal`  
3 članka (ručno u Pages → Blog):
- Understanding Hi-Res Audio
- Noise Cancellation Explained
- Building the Perfect Home Studio

---

## E) Catalog stranica — naslov & tekst

**Customize → Collections → Default collection**

| Postavka | Vrijednost |
|----------|------------|
| Show collection title | Yes |
| Title | `Products` *(ili `Full Catalog`)* |
| Description | `Browse our complete range of premium audio gear — headphones, speakers, mics and accessories.` |

**Collection page → Enable filtering:** ON  
**Enable sorting:** ON

---

## F) Footer tekst

**Customize → Footer**

| Block | Sadržaj |
|-------|---------|
| Brand blurb | `NOCTA Audio — premium sound equipment for creators, engineers and artists.` |
| Quick links | Shop · About · Contact · Shipping & Returns |
| Copyright | `© 2025 NOCTA Audio. All rights reserved.` |

---

## G) About & Contact stranice

**Online Store → Pages → Add page**

### About NOCTA
```
NOCTA Audio delivers professional-grade sound equipment for creators, engineers and artists.

From studio headphones and reference monitors to microphones, speakers and DACs — every product is designed with precision engineering and tested in real-world conditions.

Our mission: make pro audio accessible without compromising on quality.
```

### Contact
```
Questions about products, orders or setup?

Email: support@nocta-audio.com
Response time: within 24 hours (Mon–Fri)

We're here to help you find the right gear for your studio, stage or everyday listening.
```

Dodaj u **Main menu**: About, Contact

---

## H) CSS — obavezno ažuriraj

**Edit code → Assets → nocta-custom.css**  
Kopiraj cijeli fajl iz `shopify-theme/nocta-custom.css` → Save

**layout/theme.liquid** iznad `</head>`:
```liquid
{{ 'nocta-custom.css' | asset_url | stylesheet_tag }}
```

---

## I) Brza checklista

- [ ] Announcement bar — NOCTA tekst (ne "Welcome to our store")
- [ ] Hero banner dodan (nema prazne crne rupe)
- [ ] Featured collection = **Catalog Home**, Sort = Manual, 30 proizvoda
- [ ] Collection list — 5 kategorija
- [ ] Trust badges + stats + brand story + newsletter
- [ ] Colors: Text = `#F5F5F5`
- [ ] Currency = USD
- [ ] About + Contact stranice
- [ ] CSS ažuriran

---

## J) Prije / Poslije

| Prije | Poslije |
|-------|---------|
| Prazna crna homepage | Hero + kategorije + proizvodi |
| Samo Air earbuds na početnoj | Svi katalog proizvodi, različit redoslijed |
| "Welcome to our store" | NOCTA branding poruke |
| Generic shop | Premium dark + gold NOCTA look |
