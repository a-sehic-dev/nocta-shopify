# NOCTA — Šta zamijeniti u Shopify (copy-paste)

**Gdje:** Online Store → Themes → **⋯ → Edit code**

Svi fajlovi su na PC u: `C:\Users\User\Desktop\Nocsta CSV\`

---

## CHECKLIST

```
[ ] 1. Assets → nocta-custom.css     (ZAMJENI)
[ ] 2. Assets → nocta-custom.js      (NOVI fajl)
[ ] 3. Templates → index.json          (ZAMJENI CIJELI)
[ ] 4. Sections → nocta-featured-eight.liquid (NOVI — 8 proizvoda bez CSV)
[ ] 5. Sections → header-group.json  (ZAMJENI CIJELI)
[ ] 6. Layout → theme.liquid         (DODAJ 5 linija iznad </head>)
[ ] 7. Customize → Hero slika        (upload studio-pro.jpg)
```

---

## 1. CSS — Assets → `nocta-custom.css`

1. Edit code → **Assets** → klikni **`nocta-custom.css`**
   - Ako ne postoji: **Add a new asset → Create blank file** → ime: `nocta-custom.css`
2. **Ctrl+A** → obriši sve
3. Otvori na PC: **`shopify-theme\nocta-custom.css`**
4. **Ctrl+A → Ctrl+C** → zalijepi u Shopify editor
5. **Save**

---

## 2. JS — Assets → `nocta-custom.js`

1. **Add a new asset → Create blank file** → ime: `nocta-custom.js`
2. Otvori na PC: **`shopify-theme\nocta-custom.js`**
3. Kopiraj cijeli sadržaj → zalijepi → **Save**

---

## 3. Homepage — Templates → `index.json`

1. Edit code → **Templates** → **`index.json`**
2. **Obriši SAV sadržaj** u editoru
3. Otvori na PC: **`shopify-theme\templates\index.json`**
4. Kopiraj cijeli fajl → zalijepi → **Save**

**Dobijaš automatski:**
- Hero "Sound That Moves You"
- Shop by Category
- Featured Products (fiksno 8 proizvoda — bez kolekcije/CSV)
- Trust badges, brand story, stats, newsletter
- NOCTA announcement bar tekst (preko header-group)

---

## 4. Featured 8 — Sections → `nocta-featured-eight.liquid` (bez CSV importa)

1. Edit code → **Sections** → **Add a new section**
2. Ime fajla: **`nocta-featured-eight.liquid`**
3. Otvori na PC: **`shopify-theme\sections\nocta-featured-eight.liquid`**
4. Kopiraj cijeli sadržaj → zalijepi → **Save**

Prikazuje 8 proizvoda u fiksnom redoslijedu (Carry Case → Interview Kit). **Ne treba** kolekcija ni CSV import.

---

## 5. Header — Sections → `header-group.json`

1. Edit code → **Sections** → **`header-group.json`**
2. Obriši sav sadržaj
3. Otvori na PC: **`shopify-theme\sections\header-group.json`**
4. Kopiraj cijeli fajl → zalijepi → **Save**

Mijenja "Welcome to our store" → NOCTA poruke.

---

## 6. Poveži CSS — Layout → `theme.liquid`

1. Edit code → **Layout** → **`theme.liquid`**
2. Nađi liniju: `</head>`
3. **IZNAD** te linije zalijepi ovo:

```liquid
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Syne:wght@700;800&display=swap" rel="stylesheet">
{{ 'nocta-custom.css' | asset_url | stylesheet_tag }}
<script src="{{ 'nocta-custom.js' | asset_url }}" defer></script>
```

4. **Save**

⚠️ Ako već imaš `nocta-custom.css` link — **obriši duplikat**, ostavi samo JEDAN blok (fonts + css + js).

**Ispravan `<head>` kraj (primjer):**

```liquid
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Syne:wght@700;800&display=swap" rel="stylesheet">
{{ 'nocta-custom.css' | asset_url | stylesheet_tag }}
<script src="{{ 'nocta-custom.js' | asset_url }}" defer></script>

</head>
```

❌ **NE** ostavljaj `nocta-custom.css` dva puta — to je greška u head-u.

---

## 6. Import kolekcija (opciono)

**Products → Import:**

| CSV fajl | Za šta |
|----------|--------|
| `nocta-categories-collections.csv` | 5 kategorija na homepage |
| `nocta-featured-home-collection.csv` | Featured Home (bolji redoslijed proizvoda) |

Ako importuješ Featured Home, u Customize → Featured collection → Collection: **Featured Home**

---

## 7. Hero slika

**Customize → Homepage → Image banner**

Upload: `images\studio-pro.jpg` · Overlay 65% · Height: Large · **Save**

---

## 8. Boje (ako tekst i dalje nevidljiv)

**Customize → Theme settings → Colors → Scheme 1**

- Background: `#050505`
- Text: `#F5F5F5`

---

## Provjera

Klikni **View your store** → **Ctrl+F5**

| Treba vidjeti |
|---------------|
| Zlatni NOCTA AUDIO logo |
| "Free shipping on orders over $100…" (ne Welcome to our store) |
| Hero banner na početnoj |
| Featured Products grid |
| Filter/Sort vidljiv na Catalog |

---

## Mapa fajlova

```
Nocsta CSV/
├── shopify-theme/
│   ├── nocta-custom.css      → Assets
│   ├── nocta-custom.js       → Assets
│   ├── templates/index.json  → Templates
│   ├── sections/header-group.json → Sections
│   └── theme-liquid-snippet.liquid → (copy u theme.liquid)
├── nocta-categories-collections.csv
└── nocta-featured-home-collection.csv
```
