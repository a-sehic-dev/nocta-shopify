import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const products = JSON.parse(readFileSync(join(__dirname, "products-data.json"), "utf8"));

const header =
  "Handle,Title,Body (HTML),Vendor,Type,Tags,Published,Option1 Name,Option1 Value,Variant SKU,Variant Grams,Variant Inventory Tracker,Variant Inventory Qty,Variant Inventory Policy,Variant Fulfillment Service,Variant Price,Variant Compare At Price,Variant Requires Shipping,Variant Taxable,Image Src,Image Position,Image Alt Text,Google Shopping / Condition,Status";

const rows = products.map((p) => {
  const escape = (s) => `"${String(s).replace(/"/g, '""')}"`;
  return [
    p.handle,
    escape(p.title),
    escape(p.description),
    "NOCTA Audio",
    escape(p.type),
    escape(p.tags.join(", ")),
    "TRUE",
    "Title",
    "Default Title",
    p.sku,
    p.grams || 500,
    "shopify",
    p.inventory || 25,
    "deny",
    "manual",
    p.price,
    p.compareAt,
    "TRUE",
    "TRUE",
    p.imageUrl || "",
    "1",
    escape(p.title),
    p.condition || "new",
    "active",
  ].join(",");
});

writeFileSync(join(__dirname, "nocta-audio-products.csv"), [header, ...rows].join("\n"), "utf8");
console.log("CSV created: " + products.length + " products with images (USD prices).");
