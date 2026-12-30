/**
 * Assign 50 unique real cakes per occasion (8 focus categories).
 * Cakes are claimed exclusively when possible — scarce occasions first.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, "../data/cakes.json");

const CAP = 50;

/** User-requested occasions — processed scarce-first for exclusive claims */
const FOCUS_OCCASIONS = [
  "Mehndi",
  "Graduation",
  "Baby Shower",
  "Anniversary",
  "Wedding",
  "Mother's Day",
  "Father's Day",
  "Party",
];

const OTHER_OCCASIONS = ["Christmas", "Valentine's Day", "New Year"];

function isSweetTreat(cake) {
  const n = cake.name.toLowerCase();
  const t = `${cake.description || ""} ${cake.category || ""}`.toLowerCase();
  if (cake.category === "Eid Treats") return true;
  const blocked = ["gulab jamun", "motichoor", "ladoo", "barfi", "mithai", "jamun", "ambala", "mixed halwa"];
  if (blocked.some((w) => n.includes(w) || t.includes(w))) return true;
  if (/\(tray of \d+\)/i.test(cake.name)) return true;
  return false;
}

function isBirthdayBranded(cake) {
  const t = cakeText(cake);
  return /happy birthday|birthday topper|rustic happy birthday|pink happy birthday|blue happy birthday/.test(t);
}

function isFatherDayCake(cake) {
  const t = cakeText(cake);
  return /father|dad|fathers/.test(t) || cake.category === "His" || (cake.category || "").toLowerCase().startsWith("fathers");
}

function isRealCake(cake) {
  if (isSweetTreat(cake)) return false;
  const n = cake.name.toLowerCase();
  const blocked = [
    "cupcake",
    "cupcakes",
    "halwa",
    "platter",
    "bundle",
    "box of",
    "bento",
    " slice",
    "slices",
    "cheesecake cup",
    "kunafa cup",
  ];
  if (blocked.some((w) => n.includes(w))) return false;
  if (cake.shape === "Platter" || cake.design === "Bento Cakes") return false;
  return true;
}

function eligibleForOccasion(cake, occasion) {
  if (!isRealCake(cake)) return false;
  if (occasion === "Birthday") return true;
  if (isBirthdayBranded(cake)) return false;
  if (occasion === "Father's Day") return isFatherDayCake(cake);
  if (occasion === "Mother's Day") {
    if (isFatherDayCake(cake)) return false;
    return /mother|mum|mom|mothers/.test(cakeText(cake)) || cake.category === "Hers";
  }
  return true;
}

function cakeText(cake) {
  return `${cake.name} ${cake.category || ""} ${cake.page_url || ""} ${cake.description || ""}`.toLowerCase();
}

function imageKey(url) {
  return (url || "").split("?")[0];
}

function scoreCake(cake, occasion) {
  const t = cakeText(cake);
  let score = 0;

  if (cake.occasion === occasion) score += 100;
  if (cake.category === occasion) score += 90;

  const rules = {
    Mehndi: () => {
      if (/mehndi|mendi|henna/.test(t)) return 95;
      if (/pink.*green|green.*pink|purple.*green|red\s*&\s*green/.test(t)) return 75;
      if (/floral|colour theme|vibrant|ombre|pearl/.test(t)) return 45;
      if (/pink|green|purple|magenta/.test(t)) return 25;
      return 0;
    },
    Graduation: () => {
      if (/graduation|graduate|congrat/.test(t)) return 95;
      if (/gold|golden|cap\b|achievement/.test(t)) return 50;
      if (cake.design === "Number Cakes" || cake.shape === "Number") return 40;
      if (/tall|tier|celebration/.test(t)) return 30;
      return 0;
    },
    "Baby Shower": () => {
      if (/baby shower|baby boy|baby girl|little prince|little princess/.test(t)) return 95;
      if (cake.category === "Baby Shower") return 90;
      if (/baby blue|pastel|pink pearl|soft pink|gender/.test(t)) return 45;
      if (/pink|blue curl|white curl/.test(t)) return 25;
      return 0;
    },
    Anniversary: () => {
      if (/anniversary/.test(t)) return 95;
      if (cake.category === "Anniversary") return 90;
      if (/romantic|love|rosette|heart|champagne|pearl|vintage/.test(t)) return 50;
      if (/red velvet rose|floral/.test(t)) return 35;
      return 0;
    },
    Wedding: () => {
      if (/wedding|bridal|bride/.test(t)) return 95;
      if (cake.category === "Wedding" || cake.category === "Tiered") return 85;
      if (/tier|naked.*wedding|pearl|elegant|rosette/.test(t)) return 55;
      if (/white pearl|gold pearl|floral wedding/.test(t)) return 45;
      return 0;
    },
    "Mother's Day": () => {
      if (/mother|mum|mom|mothers/.test(t)) return 95;
      if (cake.category === "Hers") return 70;
      if (/pink|floral|rose|pearl|feminine|curl pink/.test(t)) return 45;
      if (/heart|vintage/.test(t)) return 30;
      return 0;
    },
    "Father's Day": () => {
      if (!isFatherDayCake(cake)) return 0;
      if (/father|dad|fathers/.test(t)) return 95;
      if (cake.category === "His" || (cake.category || "").toLowerCase().startsWith("fathers")) return 80;
      return 50;
    },
    Party: () => {
      if (/\bparty\b|celebration|gathering|platter/.test(t)) return 70;
      if (cake.category === "Party Cakes" || cake.category === "By Occasion") return 60;
      if (/sprinkle|rainbow|themed|fun|colourful/.test(t)) return 40;
      if (/round|square/.test(t)) return 15;
      return 10;
    },
    Christmas: () =>
      /christmas|xmas|festive|holiday/.test(t) ? 90 : /red velvet|gold|berry|winter/.test(t) ? 35 : 0,
    "Valentine's Day": () =>
      /valentine|heart|romantic|love/.test(t) ? 80 : /cherry heart|strawberry heart/.test(t) ? 50 : 0,
    "New Year": () =>
      /new year|nye|sparkle|gold|champagne|confetti/.test(t) ? 80 : /galaxy|iridescent|gold bow/.test(t) ? 45 : 0,
  };

  score += rules[occasion]?.() ?? 0;

  if (occasion === "Father's Day" && /mother|wedding|baby shower|mehndi/.test(t)) score -= 60;
  if (occasion === "Mother's Day" && /father|wedding|mehndi/.test(t)) score -= 50;
  if (occasion === "Wedding" && /father|baby shower|kids|peppa|unicorn|mehndi/.test(t)) score -= 40;
  if (occasion === "Baby Shower" && /wedding|father|mehndi/.test(t)) score -= 40;

  return score;
}

function pickForOccasion(occasion, pool, claimed, minScore) {
  const ranked = pool
    .filter((cake) => eligibleForOccasion(cake, occasion))
    .map((cake) => ({ cake, score: scoreCake(cake, occasion) }))
    .filter((r) => r.score >= minScore)
    .sort((a, b) => {
      const claimPenalty = (id) => (claimed.has(id) ? 1000 : 0);
      return b.score - a.score - claimPenalty(b.cake.id) + claimPenalty(a.cake.id);
    });

  const picked = [];
  const usedImages = new Set();

  for (const { cake } of ranked) {
    if (picked.length >= CAP) break;
    const key = imageKey(cake.image_url);
    if (!key || usedImages.has(key)) continue;
    picked.push(cake);
    usedImages.add(key);
    claimed.add(cake.id);
  }

  return picked;
}

const ALL_TAGGED = [...FOCUS_OCCASIONS, ...OTHER_OCCASIONS];
const cakes = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

// Remove old bulk tags; keep Birthday and other non-listed occasions only
for (const cake of cakes) {
  const kept = (cake.occasions || [cake.occasion]).filter((o) => !ALL_TAGGED.includes(o));
  if (kept.length > 0) {
    cake.occasions = kept;
  } else if (!ALL_TAGGED.includes(cake.occasion)) {
    cake.occasions = [cake.occasion];
  } else {
    cake.occasions = ["Birthday"];
  }
}

const pool = cakes.filter(isRealCake);
const claimed = new Set();
const assignment = Object.fromEntries([...FOCUS_OCCASIONS, ...OTHER_OCCASIONS].map((o) => [o, []]));

for (const occasion of FOCUS_OCCASIONS) {
  let picked = pickForOccasion(occasion, pool, claimed, 30);
  if (picked.length < CAP) picked = pickForOccasion(occasion, pool, claimed, 15);
  if (picked.length < CAP) {
    const usedImages = new Set(picked.map((c) => imageKey(c.image_url)));
    const extra = pool
      .filter((cake) => eligibleForOccasion(cake, occasion))
      .map((cake) => ({ cake, score: scoreCake(cake, occasion) }))
      .filter((r) => !picked.some((p) => p.id === r.cake.id))
      .sort((a, b) => b.score - a.score);
    for (const { cake } of extra) {
      if (picked.length >= CAP) break;
      const key = imageKey(cake.image_url);
      if (!key || usedImages.has(key)) continue;
      picked.push(cake);
      usedImages.add(key);
      if (!claimed.has(cake.id)) claimed.add(cake.id);
    }
  }
  assignment[occasion] = picked.slice(0, CAP);
}

for (const occasion of OTHER_OCCASIONS) {
  const picked = [];
  const usedImages = new Set();
  for (const minScore of [25, 15, 5]) {
    const ranked = pool
      .filter((cake) => eligibleForOccasion(cake, occasion))
      .map((cake) => ({ cake, score: scoreCake(cake, occasion) }))
      .filter((r) => r.score >= minScore)
      .sort((a, b) => b.score - a.score);
    for (const { cake } of ranked) {
      if (picked.length >= CAP) break;
      if (picked.some((p) => p.id === cake.id)) continue;
      const key = imageKey(cake.image_url);
      if (!key || usedImages.has(key)) continue;
      picked.push(cake);
      usedImages.add(key);
    }
    if (picked.length >= CAP) break;
  }
  assignment[occasion] = picked;
}

// Apply assignment tags only (exactly up to CAP per occasion)
for (const [occasion, list] of Object.entries(assignment)) {
  for (const cake of list) {
    const entry = cakes.find((c) => c.id === cake.id);
    if (entry && !entry.occasions.includes(occasion)) {
      entry.occasions.push(occasion);
    }
  }
}

for (const cake of cakes) {
  if (!isRealCake(cake)) {
    const kept = cake.occasions.filter((o) => !ALL_TAGGED.includes(o));
    cake.occasions = kept.length ? kept : [cake.occasion];
  }
}

fs.writeFileSync(dataPath, JSON.stringify(cakes, null, 2));

console.log(`Assigned up to ${CAP} unique cakes per occasion:\n`);
for (const o of FOCUS_OCCASIONS) {
  const ids = new Set(assignment[o].map((c) => c.id));
  const imgs = new Set(assignment[o].map((c) => imageKey(c.image_url)));
  console.log(`  ${o}: ${assignment[o].length} cakes, ${imgs.size} unique images`);
}

// Overlap check between focus occasions
console.log("\nOverlap between focus categories:");
for (let i = 0; i < FOCUS_OCCASIONS.length; i++) {
  for (let j = i + 1; j < FOCUS_OCCASIONS.length; j++) {
    const a = new Set(assignment[FOCUS_OCCASIONS[i]].map((c) => c.id));
    const b = assignment[FOCUS_OCCASIONS[j]].map((c) => c.id).filter((id) => a.has(id));
    if (b.length) console.log(`  ${FOCUS_OCCASIONS[i]} ∩ ${FOCUS_OCCASIONS[j]}: ${b.length}`);
  }
}
