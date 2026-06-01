import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import https from "https";

const __dirname = dirname(fileURLToPath(import.meta.url));

const CATALOG = [
  { handle: "nocta-pro-headphones", file: "01_pro_headphones.jpg", id: 3394650 },
  { handle: "nocta-studio-monitor", file: "02_studio_monitor.jpg", id: 8485733 },
  { handle: "nocta-wireless-earbuds", file: "03_wireless_earbuds.jpg", id: 3825517 },
  { handle: "nocta-dac-amplifier", file: "04_dac_amplifier.jpg", id: 4153829 },
  { handle: "nocta-condenser-mic", file: "05_condenser_mic.jpg", id: 164745 },
  { handle: "nocta-gaming-headset", file: "06_gaming_headset.jpg", id: 7180619 },
  { handle: "nocta-precision-turntable", file: "07_turntable.jpg", id: 9780441 },
  { handle: "nocta-studio-subwoofer", file: "08_subwoofer.jpg", id: 1072851 },
  { handle: "nocta-midi-controller", file: "09_midi_controller.jpg", id: 4520114 },
  { handle: "nocta-audio-interface", file: "10_audio_interface.jpg", id: 7579584 },
  { handle: "nocta-portable-speaker", file: "11_portable_speaker.jpg", id: 9791777 },
  { handle: "nocta-cinema-soundbar", file: "12_cinema_soundbar.jpg", id: 1570865 },
  { handle: "nocta-in-ear-monitors", file: "13_in_ear_monitors.jpg", id: 7669579 },
  { handle: "nocta-compact-mixer", file: "14_compact_mixer.jpg", id: 1751733 },
  { handle: "nocta-premium-cable-set", file: "15_cable_set.jpg", id: 343119 },
  { handle: "nocta-headphone-stand", file: "16_headphone_stand.jpg", id: 415167 },
  { handle: "nocta-professional-pop-filter", file: "17_pop_filter.jpg", id: 2559957 },
  { handle: "nocta-dj-controller", file: "18_dj_controller.jpg", id: 1763075 },
  { handle: "nocta-studio-chair", file: "19_studio_chair.jpg", id: 1957478 },
  { handle: "nocta-acoustic-panel-set", file: "20_acoustic_panels.jpg", id: 3183197 },
  { handle: "nocta-limited-edition-gold", file: "21_limited_gold.jpg", id: 7504135 },
  { handle: "nocta-tube-preamp", file: "22_tube_preamp.jpg", id: 6963940 },
  { handle: "nocta-podcast-bundle", file: "23_podcast_bundle.jpg", id: 2864894 },
  { handle: "nocta-studio-rack", file: "24_studio_rack.jpg", id: 3256228 },
  { handle: "nocta-power-conditioner", file: "25_power_conditioner.jpg", id: 4483610 },
];

function pexelsUrl(id) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
}

function download(url) {
  return new Promise((resolve, reject) => {
    const fetch = (u) => {
      https.get(u, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if ([301, 302, 307, 308].includes(res.statusCode)) {
          fetch(res.headers.location);
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
      }).on("error", reject);
    };
    fetch(url);
  });
}

const products = JSON.parse(readFileSync(join(__dirname, "products-data.json"), "utf8"));
const imgDir = join(__dirname, "images");

console.log("Testing & downloading 25 product images...\n");
const results = [];

for (const item of CATALOG) {
  const url = pexelsUrl(item.id);
  try {
    const buf = await download(url);
    if (buf.length < 8000) {
      results.push({ ...item, ok: false, size: buf.length, error: "too small" });
      console.log(`FAIL ${item.file} (${buf.length}b)`);
      continue;
    }
    writeFileSync(join(imgDir, item.file), buf);
    const p = products.find((x) => x.handle === item.handle);
    if (p) {
      p.imageFile = item.file;
      p.imageUrl = url;
    }
    results.push({ ...item, ok: true, size: buf.length });
    console.log(`OK   ${item.file} (${Math.round(buf.length / 1024)} KB)`);
  } catch (e) {
    results.push({ ...item, ok: false, error: e.message });
    console.log(`FAIL ${item.file}: ${e.message}`);
  }
}

writeFileSync(join(__dirname, "image-map.json"), JSON.stringify(results, null, 2) + "\n", "utf8");
writeFileSync(join(__dirname, "products-data.json"), JSON.stringify(products, null, 2) + "\n", "utf8");
console.log(`\nDone: ${results.filter((r) => r.ok).length}/${CATALOG.length} images OK`);
