import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cakes = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/cakes.json"), "utf-8"));

function isRealCake(cake) {
  const n = cake.name.toLowerCase();
  const blocked = ["cupcake", "cupcakes", "halwa", "platter", "bundle", "box of", "bento", " slice", "slices", "cheesecake cup", "kunafa cup"];
  if (blocked.some((w) => n.includes(w))) return false;
  if (cake.shape === "Platter" || cake.design === "Bento Cakes") return false;
  return true;
}

const real = cakes.filter(isRealCake);
const cats = [...new Set(cakes.map((c) => c.category).filter(Boolean))].sort();
console.log("Categories:", cats.join(", "));
console.log("Total cakes:", cakes.length, "| Real cakes:", real.length);

const occs = ["Party", "Father's Day", "Mother's Day", "Graduation", "Baby Shower", "Anniversary", "Wedding", "Mehndi"];
for (const o of occs) {
  const n = real.filter((c) => (c.occasions || [c.occasion]).includes(o)).length;
  console.log(`${o}: ${n}`);
}
