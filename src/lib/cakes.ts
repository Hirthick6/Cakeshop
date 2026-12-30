import fs from "fs";
import path from "path";
import type { Cake } from "./types";
import { imageKey, isRealCake, matchesOccasionTheme } from "./cake-filters";

const DATA_PATH = path.join(process.cwd(), "data", "cakes.json");

let cachedRaw: Cake[] | null = null;
let cachedRawMtime = 0;
let cachedAll: Cake[] | null = null;

function readCakes(): Cake[] {
  try {
    const stat = fs.statSync(DATA_PATH);
    if (cachedRaw && stat.mtimeMs === cachedRawMtime) return cachedRaw;
    cachedRaw = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8")) as Cake[];
    cachedRawMtime = stat.mtimeMs;
    cachedAll = null;
    return cachedRaw;
  } catch {
    return [];
  }
}

function invalidateCache() {
  cachedRaw = null;
  cachedRawMtime = 0;
  cachedAll = null;
}

function cakeOccasions(cake: Cake): string[] {
  if (cake.occasions?.length) return cake.occasions;
  return [cake.occasion];
}

export function getAllCakes(): Cake[] {
  if (cachedAll) return cachedAll;
  cachedAll = readCakes().filter((c) => c.available && isRealCake(c));
  return cachedAll;
}

export function getCakeBySlug(slug: string): Cake | undefined {
  return getAllCakes().find((c) => c.slug === slug);
}

export function getFeaturedCakes(limit = 8): Cake[] {
  const cakes = getAllCakes();
  const featured = cakes.filter((c) => c.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  const usedIds = new Set(featured.map((c) => c.id));
  const topUp = cakes.filter((c) => !usedIds.has(c.id)).slice(0, limit - featured.length);
  return [...featured, ...topUp];
}

export function getCakesByOccasion(occasion: string): Cake[] {
  const seen = new Set<string>();
  return getAllCakes()
    .filter((c) => cakeOccasions(c).includes(occasion) && matchesOccasionTheme(c, occasion))
    .filter((c) => {
      const key = imageKey(c.image_url);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

export function getOccasionCount(occasion: string): number {
  return getCakesByOccasion(occasion).length;
}

export function getCakesByDesign(design: string): Cake[] {
  return getAllCakes().filter((c) => c.design === design);
}

export function getCakesByFlavour(flavour: string): Cake[] {
  return getAllCakes().filter(
    (c) => c.flavour === flavour || c.flavours?.includes(flavour)
  );
}

export function getCakesByShape(shape: string): Cake[] {
  return getAllCakes().filter((c) => c.shape === shape);
}

export function searchCakes(query: string): Cake[] {
  const q = query.toLowerCase();
  return getAllCakes().filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.flavour.toLowerCase().includes(q) ||
      c.design.toLowerCase().includes(q) ||
      cakeOccasions(c).some((o) => o.toLowerCase().includes(q))
  );
}

export function filterCakes(filters: {
  occasion?: string;
  design?: string;
  flavour?: string;
  shape?: string;
  search?: string;
}): Cake[] {
  // Independent filters — only one category applies at a time (no AND logic)
  if (filters.occasion) return getCakesByOccasion(filters.occasion);
  if (filters.design) return getCakesByDesign(filters.design);
  if (filters.flavour) return getCakesByFlavour(filters.flavour);
  if (filters.shape) return getCakesByShape(filters.shape);

  if (filters.search) {
    const q = filters.search.toLowerCase();
    return getAllCakes().filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.flavour.toLowerCase().includes(q) ||
        c.design.toLowerCase().includes(q) ||
        cakeOccasions(c).some((o) => o.toLowerCase().includes(q))
    );
  }

  return getAllCakes();
}

export function getAllSlugs(): string[] {
  return getAllCakes().map((c) => c.slug);
}

export function saveCakes(cakes: Cake[]): void {
  fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
  fs.writeFileSync(DATA_PATH, JSON.stringify(cakes, null, 2));
  invalidateCache();
}

export function getNextId(cakes: Cake[]): string {
  const max = cakes.reduce((m, c) => Math.max(m, parseInt(c.id, 10) || 0), 0);
  return String(max + 1);
}

export {
  getOccasionCoverImage,
  getFlavourCoverImage,
  getDesignCoverImage,
} from "./cover-images";
