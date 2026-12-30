import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cakes = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/cakes.json"), "utf-8"));

function isSweetTreat(cake) {
  const n = cake.name.toLowerCase();
  const t = `${cake.description || ""} ${cake.category || ""}`.toLowerCase();
  if (cake.category === "Eid Treats") return true;
  const blocked = ["gulab jamun", "motichoor", "ladoo", "barfi", "mithai", "jamun", "ambala", "mixed halwa"];
  if (blocked.some((w) => n.includes(w) || t.includes(w))) return true;
  if (/\(tray of \d+\)/i.test(cake.name)) return true;
  return false;
}

function isRealCake(cake) {
  if (isSweetTreat(cake)) return false;
  const n = cake.name.toLowerCase();
  const blocked = ["cupcake", "cupcakes", "halwa", "platter", "bundle", "box of", "bento", "cheesecake cup", "kunafa cup"];
  if (blocked.some((w) => n.includes(w))) return false;
  if (cake.shape === "Platter" || cake.design === "Bento Cakes") return false;
  return true;
}

function isFatherCake(cake) {
  const t = `${cake.name} ${cake.category || ""} ${cake.page_url || ""}`.toLowerCase();
  return /father|dad|fathers/.test(t) || cake.category === "His" || (cake.category || "").toLowerCase().startsWith("fathers");
}

const fathers = cakes.filter((c) => isRealCake(c) && isFatherCake(c));
console.log("Father-themed real cakes:", fathers.length);
fathers.slice(0, 15).forEach((c) => console.log(" -", c.name));
