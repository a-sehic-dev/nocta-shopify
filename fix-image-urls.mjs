import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const products = JSON.parse(readFileSync(join(__dirname, "products-data.json"), "utf8"));

for (const p of products) {
  const label = encodeURIComponent(p.title.replace(/ /g, "+"));
  p.imageUrl = `https://placehold.co/1200x1200/0f172a/e2e8f0/png?text=NOCTA%0A${label}`;
}

writeFileSync(join(__dirname, "products-data.json"), JSON.stringify(products, null, 2) + "\n", "utf8");
console.log("Ažurirano " + products.length + " image URL-ova (placehold.co).");
