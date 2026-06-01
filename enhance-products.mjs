import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const products = JSON.parse(readFileSync(join(__dirname, "products-data.json"), "utf8"));

function desc(intro, specs) {
  const list = specs.map((s) => `<li>${s}</li>`).join("");
  return `<p>${intro}</p><h3>Technical specifications</h3><ul>${list}</ul><p><strong>Condition:</strong> Brand new — factory sealed.</p>`;
}

const ENHANCED = {
  "nocta-pro-headphones": desc(
    "Premium wireless headphones with active noise cancellation, 40-hour battery life, and studio-grade sound quality. Designed for audiophiles who demand perfection.",
    ["Driver: 40 mm dynamic", "ANC: Up to -35 dB", "Battery: 40 h (BT 5.3)", "Frequency: 20 Hz – 20 kHz", "Weight: 290 g"]
  ),
  "nocta-studio-monitor": desc(
    "Professional studio reference monitors with flat frequency response, bi-amped design, and acoustic isolation. Perfect for mixing and mastering.",
    ["Type: Active near-field (single)", "Power: 50 W RMS bi-amp", "Frequency: 45 Hz – 22 kHz", "Inputs: XLR/TRS, RCA", "Weight: 5.8 kg"]
  ),
  "nocta-wireless-earbuds": desc(
    "True wireless earbuds with active noise cancellation, spatial audio support, and 24-hour total battery life.",
    ["Bluetooth: 5.3", "ANC + transparency mode", "Battery: 8 h + 24 h case", "IPX5 water resistant", "Driver: 10 mm"]
  ),
  "nocta-dac-amplifier": desc(
    "High-resolution DAC/amp with 32-bit/384 kHz support, premium components, and balanced output.",
    ["DAC: 32-bit / 384 kHz", "SNR: 120 dB", "Output: 300 mW @ 32 Ω", "Ports: USB-C, 6.3 mm, RCA", "THD+N: &lt; 0.001%"]
  ),
  "nocta-condenser-mic": desc(
    "Professional condenser microphone with large diaphragm, cardioid pattern, and ultra-low noise floor.",
    ["Pattern: Cardioid", "Frequency: 20 Hz – 18 kHz", "Max SPL: 130 dB", "Phantom: 48 V", "Includes shock mount"]
  ),
  "nocta-gaming-headset": desc(
    "Immersive gaming headset with 7.1 surround sound, RGB lighting, and noise-cancelling microphone.",
    ["Virtual 7.1 surround", "Drivers: 50 mm", "Mic: Detachable NC", "Connection: USB + 3.5 mm", "Weight: 320 g"]
  ),
  "nocta-precision-turntable": desc(
    "Belt-drive turntable with precision tonearm, anti-skate adjustment, and built-in phono preamp.",
    ["Drive: Belt-drive", "Speeds: 33⅓ &amp; 45 RPM", "Built-in phono preamp", "Bluetooth out", "MM cartridge included"]
  ),
  "nocta-studio-subwoofer": desc(
    "10-inch powered subwoofer with 200 W RMS, variable crossover, and room correction.",
    ["Driver: 10\" woofer", "Power: 200 W RMS", "Range: 28 Hz – 150 Hz", "Phase: 0° / 180°", "Inputs: XLR, RCA"]
  ),
  "nocta-midi-controller": desc(
    "49-key MIDI controller with velocity-sensitive keys, 8 drum pads, and 16 assignable knobs.",
    ["Keys: 49 velocity sensitive", "Pads: 8 RGB", "Knobs/faders: 16 + 8", "USB-C bus powered", "DAW compatible"]
  ),
  "nocta-audio-interface": desc(
    "2-in/2-out USB audio interface with 24-bit/192 kHz resolution and zero-latency monitoring.",
    ["Inputs: 2× combo XLR/TRS", "Resolution: 24-bit / 192 kHz", "Phantom: 48 V", "Loopback for streaming", "USB-C"]
  ),
  "nocta-portable-speaker": desc(
    "Waterproof portable speaker with 360° sound, 20-hour battery, and rugged design.",
    ["Power: 30 W RMS", "IPX7 waterproof", "Battery: 20 h", "Bluetooth: 5.3", "360° sound"]
  ),
  "nocta-cinema-soundbar": desc(
    "Dolby Atmos soundbar with wireless subwoofer, HDMI eARC, and voice control.",
    ["Config: 2.1 + Atmos", "Power: 120 W total", "HDMI eARC, Optical, BT", "Wireless sub included", "Dialogue boost"]
  ),
  "nocta-in-ear-monitors": desc(
    "Professional in-ear monitors with triple-driver design and detachable cable.",
    ["Drivers: Triple hybrid", "Frequency: 18 Hz – 20 kHz", "Isolation: -26 dB", "Cable: Detachable MMCX", "3 tip sizes"]
  ),
  "nocta-compact-mixer": desc(
    "8-channel analog mixer with USB interface, 3-band EQ, and built-in effects.",
    ["Channels: 8", "Phantom: 48 V (ch 1–4)", "EQ: 3-band per channel", "USB: 2×2 interface", "DSP effects"]
  ),
  "nocta-premium-cable-set": desc(
    "Professional cable set with gold-plated connectors and braided OFC copper shielding.",
    ["2× XLR 3 m", "2× XLR–TRS 3 m", "1× instrument 6 m", "4× patch cables", "Gold-plated connectors"]
  ),
  "nocta-headphone-stand": desc(
    "Premium aluminum headphone stand with silicone padding and cable management.",
    ["Material: Aluminum + TPU", "Anti-slip base", "Fits all over-ear models", "Height: 280 mm", "Weight: 280 g"]
  ),
  "nocta-professional-pop-filter": desc(
    "Dual-layer pop filter with gooseneck mount — essential for clean vocal recordings.",
    ["Dual nylon mesh", "Diameter: 15 cm", "Gooseneck: 30 cm", "Universal clamp", "Weight: 120 g"]
  ),
  "nocta-dj-controller": desc(
    "2-deck DJ controller with jog wheels, performance pads, and Serato integration.",
    ["2× touch jog wheels", "8 performance pads", "Built-in 2×2 audio", "Serato DJ Pro ready", "USB-C"]
  ),
  "nocta-studio-chair": desc(
    "Ergonomic studio chair with memory foam padding and adjustable armrests.",
    ["Mesh back + lumbar", "Gas lift height", "360° swivel", "Max load: 120 kg", "Adjustable armrests"]
  ),
  "nocta-acoustic-panel-set": desc(
    "6-pack acoustic treatment panels with fire-resistant foam and mounting hardware.",
    ["Quantity: 6 panels", "Size: 60×60×5 cm each", "NRC: ~0.85", "Fire-retardant foam", "Mounting kit included"]
  ),
  "nocta-limited-edition-gold": desc(
    "Limited edition gold-plated headphones with numbered certificate and premium case. Only 500 units.",
    ["Gold-plated finish", "Numbered certificate", "Hard-shell case", "Response: 5 Hz – 40 kHz", "3-year warranty"]
  ),
  "nocta-tube-preamp": desc(
    "Vintage-style tube preamp with warm harmonic saturation and VU meter.",
    ["Dual triode tubes", "High-pass filter", "VU meter", "XLR in/out", "Warm analog saturation"]
  ),
  "nocta-podcast-bundle": desc(
    "Complete podcast kit: USB mic, boom arm, shock mount, and pop filter.",
    ["USB condenser mic", "Boom arm + shock mount", "Pop filter included", "Plug-and-play", "Headphone out"]
  ),
  "nocta-studio-rack": desc(
    "16U equipment rack with casters, cable management, and tempered glass door.",
    ["Capacity: 16U", "Locking casters", "Cable management", "Glass front door", "Ventilated rear"]
  ),
  "nocta-power-conditioner": desc(
    "9-outlet power conditioner with surge protection and noise filtering.",
    ["Outlets: 9 protected", "Surge protection", "RFI/EMI filtering", "Voltage display", "Rack mountable"]
  ),
};

for (const p of products) {
  if (ENHANCED[p.handle]) p.description = ENHANCED[p.handle];
  p.currency = "USD";
  p.condition = "new";
  p.inventory = p.inventory || 25;
  p.grams = p.grams || 500;
}

writeFileSync(join(__dirname, "products-data.json"), JSON.stringify(products, null, 2) + "\n", "utf8");
console.log("Enhanced " + products.length + " products (USD, specs, condition).");
