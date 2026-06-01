/**
 * NOCTA Audio — bulk import na Shopify demo shop
 *
 * Prije pokretanja:
 *   1. shopify store auth --store TVOJ-SHOP.myshopify.com --scopes write_products,read_products
 *   2. node import-to-shopify.mjs --store TVOJ-SHOP.myshopify.com
 */

import { readFileSync } from "fs";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const products = JSON.parse(readFileSync(join(__dirname, "products-data.json"), "utf8"));

const storeArg = process.argv.find((a) => a.startsWith("--store="));
const store = storeArg?.split("=")[1] || process.env.SHOPIFY_STORE;

if (!store) {
  console.error("\n❌ Navedi shop: node import-to-shopify.mjs --store=tvoj-shop.myshopify.com\n");
  console.error("Prvo se uloguj: shopify store auth --store tvoj-shop.myshopify.com --scopes write_products,read_products\n");
  process.exit(1);
}

const agentPrefix =
  process.platform === "win32"
    ? 'set SHOPIFY_CLI_AGENT_INFO=n:cursor|v:1|p:composer&& set SHOPIFY_CLI_AGENT_IDS=s:import|r:1|i:1&& '
    : 'SHOPIFY_CLI_AGENT_INFO="n:cursor|v:1|p:composer" SHOPIFY_CLI_AGENT_IDS="s:import|r:1|i:1" ';

function runShopify(query, variables = {}, allowMutations = false) {
  const varsJson = JSON.stringify(variables).replace(/"/g, '\\"');
  const flags = allowMutations ? " --allow-mutations" : "";
  const cmd = `${agentPrefix}shopify store execute --store ${store} --query "${query.replace(/"/g, '\\"')}" --variables "${varsJson}"${flags}`;
  try {
    const out = execSync(cmd, { encoding: "utf8", shell: true, stdio: ["pipe", "pipe", "pipe"] });
    return JSON.parse(out);
  } catch (e) {
    const msg = e.stderr || e.stdout || e.message;
    throw new Error(msg);
  }
}

const CREATE_MUTATION = `
mutation productCreate($product: ProductCreateInput!, $media: [CreateMediaInput!]) {
  productCreate(product: $product, media: $media) {
    product { id handle title onlineStoreUrl }
    userErrors { field message }
  }
}`;

console.log(`\n🚀 Import ${products.length} proizvoda na: ${store}\n`);

let ok = 0;
let fail = 0;

for (const p of products) {
  process.stdout.write(`  → ${p.title} ... `);

  const media = [{ originalSource: p.imageUrl, alt: p.title, mediaContentType: "IMAGE" }];

  const variables = {
    product: {
      title: p.title,
      handle: p.handle,
      descriptionHtml: p.description,
      vendor: "NOCTA Audio",
      productType: p.type,
      tags: p.tags,
      status: "ACTIVE",
      productOptions: [{ name: "Title", values: [{ name: "Default Title" }] }],
      variants: [
        {
          optionValues: [{ optionName: "Title", name: "Default Title" }],
          price: p.price,
          compareAtPrice: p.compareAt,
          sku: p.sku,
          inventoryItem: { tracked: true },
        },
      ],
    },
    media,
  };

  try {
    const result = runShopify(CREATE_MUTATION, variables, true);
    const errors = result?.data?.productCreate?.userErrors;
    if (errors?.length) {
      console.log("⚠️  " + errors.map((e) => e.message).join(", "));
      fail++;
    } else {
      console.log("✅");
      ok++;
    }
  } catch (err) {
    console.log("❌");
    console.error("     ", String(err).slice(0, 200));
    fail++;
  }

  await new Promise((r) => setTimeout(r, 800));
}

console.log(`\n✔ Gotovo: ${ok} uspješno, ${fail} grešaka`);
console.log(`\nProvjeri shop: https://${store.replace(".myshopify.com", "")}.myshopify.com/admin/products\n`);
