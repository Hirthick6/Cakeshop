import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cakes = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/cakes.json"), "utf-8"));

const OCCASIONS = [
  "Birthday", "Party", "Father's Day", "Mother's Day", "Graduation",
  "Baby Shower", "Anniversary", "Wedding", "Mehndi", "Christmas",
  "Valentine's Day", "New Year",
];

for (const o of OCCASIONS) {
  const n = cakes.filter((x) => (x.occasions || [x.occasion]).includes(o)).length;
  console.log(`${o}: ${n}`);
}
