# NOCTA — Fix Images + Premium Copy

## PART 1 — Fix images (fastest way)

### Option A — Manual (15 min, recommended)

For each product in Shopify Admin:

1. **Products** → search product name
2. Scroll to **Media**
3. Click **X** on wrong image → delete
4. **Upload new image** from folder:  
   `C:\Users\User\Desktop\Nocsta CSV\images\`
5. **Save**

Use this table — **file must match product**:

| # | Product in Shopify | Upload this file |
|---|-------------------|------------------|
| 01 | NOCTA Studio Headphones | `01_headphones.jpg` |
| 02 | NOCTA Studio Monitor | `02_studio_monitor.jpg` |
| 03 | NOCTA Wireless Earbuds | `03_earbuds.jpg` |
| 04 | NOCTA Hi-Fi DAC | `04_dac.jpg` |
| 05 | NOCTA Studio Condenser Microphone | `05_microphone.jpg` |
| 06 | NOCTA Gaming Headset 7.1 | `06_gaming_headset.jpg` |
| 07 | NOCTA Vinyl Turntable | `07_turntable.jpg` |
| 08 | NOCTA Powered Subwoofer | `08_subwoofer.jpg` |
| 09 | NOCTA MIDI Controller | `09_midi_controller.jpg` |
| 10 | NOCTA Audio Interface 2×2 | `10_audio_interface.jpg` |
| 11 | NOCTA Portable Bluetooth Speaker | `11_portable_speaker.jpg` |
| 12 | NOCTA Soundbar 2.1 | `12_soundbar.jpg` |
| 13 | NOCTA In-Ear Monitors Pro | `13_in_ear_monitors.jpg` |
| 14 | NOCTA Analog Mixer | `14_mixer.jpg` |
| 15 | NOCTA Studio Cable Set | `15_cable_set.jpg` |
| 16 | NOCTA Headphone Stand | `16_headphone_stand.jpg` |
| 17 | NOCTA Pop Filter | `17_pop_filter.jpg` |
| 18 | NOCTA DJ Controller | `18_dj_controller.jpg` |
| 19 | NOCTA Studio Chair | `19_studio_chair.jpg` |
| 20 | NOCTA Acoustic Panels (6-Pack) | `20_acoustic_panels.jpg` |
| 21 | NOCTA Limited Edition Bundle | `21_limited_edition.jpg` |

**Tip:** Open `images` folder on one side, Shopify on the other — drag & drop.

---

### Option B — Re-download fresh images first

In PowerShell:

```powershell
cd "C:\Users\User\Desktop\Nocsta CSV"
node apply-image-map.mjs
powershell -ExecutionPolicy Bypass -File .\download-images.ps1
```

Then do **Option A** manual upload (Shopify can't bulk-replace images from PC without app/API).

---

## PART 2 — Update CSS (premium)

1. **Edit code** → **Assets** → `nocta-custom.css`
2. Replace ALL with new file from:  
   `shopify-theme/nocta-custom.css` (updated version)
3. **Save** → refresh store

---

## PART 3 — Premium text (copy-paste in Customize)

### Announcement bar
**Header → Announcement bar → Text:**
```
Free EU shipping on orders over €100  ·  2-year warranty  ·  New Limited Edition drop
```

---

### Featured collection section
**Heading:**
```
Best Sellers
```
**Description (if field exists):**
```
Our most trusted gear — studio-tested, creator-approved.
```

---

### Rich text (add section — tagline strip)
**Add section → Rich text:**
```
STUDIO MONITORS  ·  HEADPHONES  ·  INTERFACES  ·  DJ GEAR  ·  MICROPHONES  ·  HI-FI
```

---

### Image with text (brand story)
**Add section → Image with text**

| Field | Text |
|-------|------|
| Heading | Built for the studio. Ready for the stage. |
| Text | NOCTA Audio delivers professional-grade sound for creators who refuse to compromise. From home studios to live venues — precision engineering, premium materials, real-world performance. |
| Button | Explore the Collection |

---

### Multicolumn (3 columns)

**Column 1**
- Heading: `Free Shipping`
- Text: `Complimentary delivery on all orders over €100 across the EU.`

**Column 2**
- Heading: `2-Year Warranty`
- Text: `Every product covered. Hassle-free support when you need it.`

**Column 3**
- Heading: `Expert Support`
- Text: `Setup advice from audio professionals — before and after purchase.`

---

### Newsletter
**Heading:** `Join the NOCTA List`  
**Text:** `Early access to drops, exclusive bundles, and studio tips. No spam.`

---

### Footer tagline (Theme settings or footer block)
```
Precision audio for creators, engineers and artists.
```

---

## PART 4 — About page

**Online Store → Pages → Add page**

**Title:** About NOCTA  
**Content:**
```
NOCTA Audio was built for one purpose: give every creator access to professional sound.

We design studio monitors, headphones, interfaces, and live gear with the same standards used in professional environments — neutral tuning, durable builds, and honest specs.

Whether you're producing beats at home, recording a podcast, or performing live, NOCTA is engineered to deliver clarity you can trust.

Professional sound. Accessible price. That's the NOCTA promise.
```

---

## PART 5 — Contact page

**Title:** Contact  
**Content:**
```
Have a question about products, orders, or setup?

Email: support@nocta-audio.com
Response time: Within 24 hours (Mon–Fri)

We're here to help you get the most from your gear.
```

---

## Checklist before Upwork video

- [ ] All 21 products have correct images
- [ ] Updated CSS saved in nocta-custom.css asset
- [ ] Announcement bar text set
- [ ] Featured collection titled "Best Sellers"
- [ ] About + Contact pages created
- [ ] Currency EUR (Settings → Markets)
