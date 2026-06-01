import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const products = JSON.parse(readFileSync(join(__dirname, "products-data.json"), "utf8"));

function darkImage(label) {
  const text = encodeURIComponent(`NOCTA\n${label}`);
  return `https://placehold.co/1200x1200/0a0a0a/c9a227/png?text=${text}`;
}

const labels = {
  "nocta-studio-headphones": "Studio Headphones",
  "nocta-studio-monitor": "Studio Monitor",
  "nocta-wireless-earbuds": "Wireless Earbuds",
  "nocta-hi-fi-dac": "Hi-Fi DAC",
  "nocta-condenser-microphone": "Studio Microphone",
  "nocta-gaming-headset": "Gaming Headset",
  "nocta-vinyl-turntable": "Vinyl Turntable",
  "nocta-powered-subwoofer": "Subwoofer 10",
  "nocta-midi-controller": "MIDI Controller",
  "nocta-audio-interface": "Audio Interface",
  "nocta-portable-speaker": "Portable Speaker",
  "nocta-soundbar": "Soundbar 2.1",
  "nocta-in-ear-monitors": "In-Ear Monitors",
  "nocta-analog-mixer": "Analog Mixer",
  "nocta-studio-cable-set": "Cable Set Pro",
  "nocta-headphone-stand": "Headphone Stand",
  "nocta-pop-filter": "Pop Filter",
  "nocta-dj-controller": "DJ Controller",
  "nocta-studio-chair": "Studio Chair",
  "nocta-acoustic-panels": "Acoustic Panels",
  "nocta-limited-edition": "Limited Edition",
};

const realPhotos = {
  "nocta-condenser-microphone":
    "https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "nocta-dj-controller":
    "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "nocta-analog-mixer":
    "https://images.pexels.com/photos/1751733/pexels-photo-1751733.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "nocta-studio-chair":
    "https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

const map = products.map((p) => ({
  handle: p.handle,
  file: p.imageFile,
  url: realPhotos[p.handle] || darkImage(labels[p.handle] || p.title),
  type: realPhotos[p.handle] ? "photo" : "dark-brand",
}));

writeFileSync(join(__dirname, "image-map.json"), JSON.stringify(map, null, 2) + "\n", "utf8");

for (const p of products) {
  const m = map.find((x) => x.handle === p.handle);
  if (m) p.imageUrl = m.url;
}
writeFileSync(join(__dirname, "products-data.json"), JSON.stringify(products, null, 2) + "\n", "utf8");

console.log("Generated image map:");
map.forEach((m) => console.log(`  ${m.type.padEnd(10)} ${m.file}`));

execSync("node regenerate-csv.mjs", { cwd: __dirname, stdio: "inherit" });
execSync("powershell -ExecutionPolicy Bypass -File download-images.ps1", { cwd: __dirname, stdio: "inherit" });
