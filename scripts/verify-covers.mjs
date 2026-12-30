import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cakes = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/cakes.json"), "utf-8"));

const COVERS = [
  ["Birthday", "unicorn-rainbow-themed-cake"],
  ["Party", "rainbow-sprinkle-tall-cake"],
  ["Father's Day", "classic-fathers-day-cake"],
  ["Mother's Day", "strawberry-white-curl-pink"],
  ["Graduation", "chocolate-graduate-celebration-delight"],
  ["Baby Shower", "classic-baby-shower"],
  ["Anniversary", "champagne-pearl-vintage-heart-cake"],
  ["Wedding", "dubai-chocolate-wedding-cake"],
  ["Mehndi", "pink-green-mendi-flowers"],
  ["Christmas", "red-velvet-rose"],
  ["Valentine's Day", "chocolate-heart-with-strawberries"],
  ["New Year", "vintage-gold-ribbon-cake"],
];

const images = new Set();
for (const [occ, slug] of COVERS) {
  const c = cakes.find((x) => x.slug === slug);
  const img = c?.image_url?.split("?")[0];
  const dup = images.has(img);
  if (img) images.add(img);
  console.log(`${occ}: ${c?.name || "MISSING"} ${dup ? "⚠ DUPLICATE IMAGE" : "✓"}`);
}
