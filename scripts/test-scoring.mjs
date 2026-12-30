import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cakes = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/cakes.json"), "utf-8"));

function isRealCake(cake) {
  const n = cake.name.toLowerCase();
  const blocked = ["cupcake", "cupcakes", "halwa", "bundle", "box of", "bento", "cheesecake cup", "kunafa cup"];
  if (blocked.some((w) => n.includes(w))) return false;
  if (cake.design === "Bento Cakes") return false;
  return true;
}

function text(c) {
  return `${c.name} ${c.category || ""} ${c.page_url || ""} ${c.description || ""}`.toLowerCase();
}

const scorers = {
  Mehndi: (c, t) => {
    if (/mehndi|mendi|henna/.test(t)) return 100;
    if (c.category === "Mehndi") return 95;
    if (/pink.*green|green.*pink|purple.*green|red.*green/.test(t)) return 70;
    if (/floral|colour theme|vibrant|ombre/.test(t)) return 35;
    return 0;
  },
  Graduation: (c, t) => {
    if (/graduation|graduate|congrat/.test(t)) return 100;
    if (c.category === "Graduation") return 95;
    if (/gold|golden|achievement|number/.test(t)) return 40;
    if (c.design === "Number Cakes") return 30;
    return 0;
  },
};

const real = cakes.filter(isRealCake);
for (const [occ, fn] of Object.entries(scorers)) {
  const n = real.filter((c) => fn(c, text(c)) > 0).length;
  const n30 = real.filter((c) => fn(c, text(c)) >= 30).length;
  console.log(occ, "score>0:", n, "score>=30:", n30);
}
