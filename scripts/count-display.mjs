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

function imageKey(url) {
  return (url || "").split("?")[0];
}

const occs = ["Party", "Father's Day", "Mother's Day", "Graduation", "Baby Shower", "Anniversary", "Wedding", "Mehndi"];

for (const o of occs) {
  const seen = new Set();
  const list = cakes
    .filter((c) => c.occasions?.includes(o) && isRealCake(c))
    .filter((c) => {
      const k = imageKey(c.image_url);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  console.log(`${o}: ${list.length} (displayed on site)`);
}
