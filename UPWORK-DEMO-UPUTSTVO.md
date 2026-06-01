# NOCTA Audio — Shopify Demo za Upwork

Kompletan paket za učenje i demonstraciju: CSV import, slike, opisi, cijene i (opciono) CLI import.

---

## Šta imaš u folderu

| Fajl | Šta radi |
|------|----------|
| `nocta-audio-products.csv` | Import u Shopify Admin (Products → Import) |
| `products-data.json` | Isti proizvodi u JSON formatu |
| `images/` | Lokalne slike (pokreni `download-images.ps1`) |
| `import-to-shopify.mjs` | Automatski upload preko Shopify CLI |
| `VIDEO-SCRIPT.md` | Šta snimiti za Upwork portfolio video |

---

## NAJBRŽI NAČIN — CSV import (5 minuta)

### Korak 1: Preuzmi slike (opciono, za portfolio)

```powershell
cd "C:\Users\User\Desktop\Nocsta CSV"
.\download-images.ps1
```

### Korak 2: Import proizvoda

1. Uloguj se na **Shopify Admin** → tvoj demo shop
2. **Products** → **Import**
3. Odaberi `nocta-audio-products.csv`
4. Klikni **Upload and preview** → **Import products**
5. Sačekaj 1–2 minute — **21 proizvod** sa slikama, opisima i cijenama u EUR

> CSV već ima **javne URL-ove slika** (Unsplash) — Shopify ih automatski preuzme pri importu.

### Korak 3: Dodaj video na 1 proizvod (za demo)

1. Otvori proizvod **NOCTA Limited Edition Audio Bundle**
2. U **Media** sekciji klikni **Add media** → **Upload video**
3. Upload bilo koji kratki MP4 (npr. product showcase 10–30 sek)
4. Ili ubaci YouTube link

---

## NAPREDNI NAČIN — Shopify CLI (automatski)

### Instalacija (jednom)

Shopify CLI je već instaliran. Provjeri:

```powershell
shopify version
```

### Korak 1: Poveži shop (otvara browser za login)

Zamijeni `TVOJ-SHOP` sa imenom tvog demo shopa:

```powershell
shopify store auth --store TVOJ-SHOP.myshopify.com --scopes write_products,read_products
```

### Korak 2: Pokreni import

```powershell
cd "C:\Users\User\Desktop\Nocsta CSV"
node import-to-shopify.mjs --store=TVOJ-SHOP.myshopify.com
```

---

## Za Upwork portfolio — šta pokazati klijentu

1. **Prije/poslije** — prazan shop → pun katalog (21 proizvod)
2. **CSV workflow** — kako pripremiš podatke u Excel/CSV
3. **Product page** — slika, opis, specifikacije, cijena u EUR
4. **Video na proizvodu** — kratki demo kako se dodaje media
5. **Organizacija** — Collections (npr. Slušalice, Studio, Gaming)

---

## Collections (preporučeno za demo)

Nakon importa, napravi kolekcije:

| Kolekcija | Proizvodi |
|-----------|-----------|
| Slušalice | Headphones, Earbuds, Gaming, IEM |
| Studio | Monitor, Interface, Mixer, Mic, Panels |
| DJ & Live | Turntable, DJ Controller, Subwoofer |
| Pribor | Cables, Stand, Pop Filter |

**Products → Collections → Create collection → Manual** → dodaj proizvode.

---

## Česta pitanja

**Mogu li ti dati login da ti uradiš?**  
Ne dijelj lozinku. Koristi CSV import (gore) ili `shopify store auth` — sigurno i standardno.

**Valuta EUR?**  
Shopify Admin → **Settings → Markets → Bosnia/EU** → postavi EUR kao prikaz. Cijene u CSV su u EUR.

**Duplikati pri ponovnom importu?**  
Shopify ne ažurira postojeće po defaultu. Obriši stare proizvode prije novog importa ili koristi CLI skriptu.

---

## Upwork opis vještina (copy-paste)

> Shopify product catalog setup: bulk CSV import, product descriptions with HTML specs, image sourcing & optimization, EUR pricing, collections organization, and product media (images + video). Demo store: NOCTA Audio — 21 audio products with full technical specifications.
