import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import https from "https";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Curated Unsplash photos — product-relevant audio gear
const MAP = [
  { handle: "nocta-pro-headphones", file: "01_pro_headphones.jpg", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=85" },
  { handle: "nocta-studio-monitor", file: "02_studio_monitor.jpg", url: "https://images.unsplash.com/photo-1598488035139-bdbb2231d95f?w=1200&q=85" },
  { handle: "nocta-wireless-earbuds", file: "03_wireless_earbuds.jpg", url: "https://images.unsplash.com/photo-1590658268037-6bf895625d47?w=1200&q=85" },
  { handle: "nocta-dac-amplifier", file: "04_dac_amplifier.jpg", url: "https://images.unsplash.com/photo-1558753960-83bdf5ae433d?w=1200&q=85" },
  { handle: "nocta-condenser-mic", file: "05_condenser_mic.jpg", url: "https://images.unsplash.com/photo-1590602847861-f357a9332afa?w=1200&q=85" },
  { handle: "nocta-gaming-headset", file: "06_gaming_headset.jpg", url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcf?w=1200&q=85" },
  { handle: "nocta-precision-turntable", file: "07_turntable.jpg", url: "https://images.unsplash.com/photo-1603048588665-791ca794cca0?w=1200&q=85" },
  { handle: "nocta-studio-subwoofer", file: "08_subwoofer.jpg", url: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=1200&q=85" },
  { handle: "nocta-midi-controller", file: "09_midi_controller.jpg", url: "https://images.unsplash.com/photo-1511379938543-c1f69419868d?w=1200&q=85" },
  { handle: "nocta-audio-interface", file: "10_audio_interface.jpg", url: "https://images.unsplash.com/photo-1598653228710-28bf1049621f?w=1200&q=85" },
  { handle: "nocta-portable-speaker", file: "11_portable_speaker.jpg", url: "https://images.unsplash.com/photo-1608043159322-3168e2783d16?w=1200&q=85" },
  { handle: "nocta-cinema-soundbar", file: "12_cinema_soundbar.jpg", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85" },
  { handle: "nocta-in-ear-monitors", file: "13_in_ear_monitors.jpg", url: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=1200&q=85" },
  { handle: "nocta-compact-mixer", file: "14_compact_mixer.jpg", url: "https://images.unsplash.com/photo-1571330724146-343cb9f0665c?w=1200&q=85" },
  { handle: "nocta-premium-cable-set", file: "15_cable_set.jpg", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85" },
  { handle: "nocta-headphone-stand", file: "16_headphone_stand.jpg", url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1200&q=85" },
  { handle: "nocta-professional-pop-filter", file: "17_pop_filter.jpg", url: "https://images.unsplash.com/photo-1478737271739-69f6a503a252?w=1200&q=85" },
  { handle: "nocta-dj-controller", file: "18_dj_controller.jpg", url: "https://images.unsplash.com/photo-1571330724146-343cb9f0665c?w=1200&q=85" },
  { handle: "nocta-studio-chair", file: "19_studio_chair.jpg", url: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=1200&q=85" },
  { handle: "nocta-acoustic-panel-set", file: "20_acoustic_panels.jpg", url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa6f?w=1200&q=85" },
  { handle: "nocta-limited-edition-gold", file: "21_limited_gold.jpg", url: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1200&q=85" },
  { handle: "nocta-tube-preamp", file: "22_tube_preamp.jpg", url: "https://images.unsplash.com/photo-1558753960-83bdf5ae433d?w=1200&q=85" },
  { handle: "nocta-podcast-bundle", file: "23_podcast_bundle.jpg", url: "https://images.unsplash.com/photo-1478737271739-69f6a503a252?w=1200&q=85" },
  { handle: "nocta-studio-rack", file: "24_studio_rack.jpg", url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=85" },
  { handle: "nocta-power-conditioner", file: "25_power_conditioner.jpg", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85" },
];

function download(url) {
  return new Promise((resolve, reject) => {
    const go = (u) => {
      https.get(u, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if ([301, 302, 307, 308].includes(res.statusCode)) {
          go(res.headers.location);
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
      }).on("error", reject);
    };
    go(url);
  });
}

const products = JSON.parse(readFileSync(join(__dirname, "products-data.json"), "utf8"));
const imgDir = join(__dirname, "images");

console.log("Downloading 25 Unsplash images...\n");
let ok = 0;
for (const item of MAP) {
  try {
    const buf = await download(item.url);
    if (buf.length < 8000) {
      console.log(`FAIL ${item.file} (too small)`);
      continue;
    }
    writeFileSync(join(imgDir, item.file), buf);
    const p = products.find((x) => x.handle === item.handle);
    if (p) {
      p.imageFile = item.file;
      p.imageUrl = item.url;
    }
    ok++;
    console.log(`OK   ${item.file}`);
  } catch (e) {
    console.log(`FAIL ${item.file}: ${e.message}`);
  }
}

writeFileSync(join(__dirname, "products-data.json"), JSON.stringify(products, null, 2) + "\n", "utf8");
writeFileSync(join(__dirname, "image-map.json"), JSON.stringify(MAP, null, 2) + "\n", "utf8");
console.log(`\n${ok}/25 downloaded.`);
