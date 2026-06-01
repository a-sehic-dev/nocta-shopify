import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const products = JSON.parse(readFileSync(join(__dirname, "products-data.json"), "utf8"));
const map = JSON.parse(readFileSync(join(__dirname, "image-map.json"), "utf8"));

const byHandle = Object.fromEntries(map.map((m) => [m.handle, m]));

for (const p of products) {
  const m = byHandle[p.handle];
  if (m) {
    p.imageUrl = m.url;
    p.imageFile = m.file;
  }
}

writeFileSync(join(__dirname, "products-data.json"), JSON.stringify(products, null, 2) + "\n", "utf8");
console.log("Updated " + products.length + " product image URLs.");
