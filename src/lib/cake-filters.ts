import type { Cake } from "./types";

const SWEET_KEYWORDS = [
  "gulab jamun",
  "motichoor",
  "ladoo",
  "barfi",
  "mithai",
  "jamun",
  "ambala",
  "mixed halwa",
  "habshi halwa",
  "gajar halwa",
];

/** Mithai / tray sweets — not ice cream cakes. */
export function isSweetTreat(cake: Cake): boolean {
  const n = cake.name.toLowerCase();
  const text = `${cake.description || ""} ${cake.category || ""}`.toLowerCase();
  if (cake.category === "Eid Treats") return true;
  if (SWEET_KEYWORDS.some((w) => n.includes(w) || text.includes(w))) return true;
  if (/\(tray of \d+\)/i.test(cake.name)) return true;
  return false;
}

/** Cakes with visible Happy Birthday branding — wrong for Father's Day etc. */
export function isBirthdayBranded(cake: Cake): boolean {
  const text = `${cake.name} ${cake.description || ""}`.toLowerCase();
  return /happy birthday|birthday topper|rustic happy birthday|pink happy birthday|blue happy birthday/.test(
    text
  );
}

const EXCLUDED_DESIGNS = new Set([
  "Bento Cakes",
  "Naked Cakes",
  "Safari Cakes",
  "Football Cakes",
  "Bow Cakes",
  "Logo Cakes",
]);

const EXCLUDED_OCCASIONS = new Set(["Mehndi", "New Year"]);

/** Round/square/heart/tier cakes only — excludes disallowed categories and non-cake items. */
export function isRealCake(cake: Cake): boolean {
  if (isSweetTreat(cake)) return false;
  if (EXCLUDED_OCCASIONS.has(cake.occasion)) return false;

  const catLower = (cake.category || "").toLowerCase();
  if (catLower === "eid" || catLower === "eid treats") return false;

  const n = cake.name.toLowerCase();
  const s = (cake.slug || "").toLowerCase();
  const designLower = (cake.design || "").toLowerCase();
  const blocked = [
    "cupcake",
    "cupcakes",
    "halwa",
    "platter",
    "bundle",
    "box of",
    "bento",
    "naked",
    "safari",
    "football",
    "mehndi",
    "mendi",
    "new year",
    "new-year",
    "corporate",
    " slice",
    "slices",
    "cheesecake cup",
    "kunafa cup",
  ];
  if (blocked.some((w) => n.includes(w) || s.includes(w) || designLower.includes(w))) return false;
  if (/\beid\b/.test(n) || /(^|-)eid(-|$)/.test(s)) return false;
  if (
    cake.shape === "Platter" ||
    cake.shape === "Bento" ||
    EXCLUDED_DESIGNS.has(cake.design)
  ) {
    return false;
  }
  return true;
}

export function isFatherDayCake(cake: Cake): boolean {
  const text = `${cake.name} ${cake.category || ""} ${cake.page_url || ""}`.toLowerCase();
  return (
    /father|dad|fathers/.test(text) ||
    cake.category === "His" ||
    (cake.category || "").toLowerCase().startsWith("fathers")
  );
}

/** Extra rules so occasion listings match their title. */
export function matchesOccasionTheme(cake: Cake, occasion: string): boolean {
  if (!isRealCake(cake)) return false;
  if (occasion === "Birthday") return true;
  if (isBirthdayBranded(cake)) return false;
  if (occasion === "Father's Day") return isFatherDayCake(cake);
  if (occasion === "Mother's Day") {
    const text = `${cake.name} ${cake.category || ""}`.toLowerCase();
    if (isFatherDayCake(cake)) return false;
    return (
      /mother|mum|mom|mothers/.test(text) ||
      cake.category === "Hers"
    );
  }
  return true;
}

/** Normalise Cakebox image URL for deduplication. */
export function imageKey(url: string): string {
  return url.split("?")[0];
}

