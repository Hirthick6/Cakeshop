import fs from "fs";
import path from "path";
import type { Cake } from "./types";
import { toHdCakeImage } from "./image-utils";
import { isRealCake, imageKey } from "./cake-filters";

const DATA_PATH = path.join(process.cwd(), "data", "cakes.json");

function loadCakes(): Cake[] {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    return (JSON.parse(raw) as Cake[]).filter((c) => c.available);
  } catch {
    return [];
  }
}

/**
 * One unique real cake per occasion — slug order is priority.
 * Each slug is used for at most one occasion cover.
 */
const OCCASION_COVER_SLUGS: { occasion: string; slugs: string[] }[] = [
  { occasion: "Birthday", slugs: ["peppa-pig-themed-cake", "disney-princess-kids-cake"] },
  { occasion: "Party", slugs: ["chocolate-cigarillo-red-flowers", "ombre-pink-pearl-tall-cake"] },
  { occasion: "Father's Day", slugs: ["classic-fathers-day-cake", "fathers-day-chocolate-strawberry-flake-crossword-cake"] },
  { occasion: "Mother's Day", slugs: ["strawberry-white-curl-pink", "ombre-pink-pearl-tall-cake"] },
  { occasion: "Graduation", slugs: ["chocolate-graduate-celebration-delight", "berry-chocolate-two-tier-graduate-celebration"] },
  { occasion: "Baby Shower", slugs: ["classic-baby-shower"] },
  { occasion: "Anniversary", slugs: ["champagne-pearl-vintage-heart-cake", "classic-rosette"] },
  { occasion: "Wedding", slugs: ["dubai-chocolate-wedding-cake", "white-pearl-wedding-cake"] },
  { occasion: "Christmas", slugs: ["red-velvet-rose", "galaxy-sprinkles-cake"] },
  { occasion: "Valentine's Day", slugs: ["chocolate-heart-with-strawberries", "vintage-cherry-heart-cake"] },
];

const FLAVOUR_SLUGS: Record<string, string[]> = {
  Chocolate: ["dubai-chocolate-cake", "chocolate-hazelnut-round-cake"],
  Vanilla: ["classic-rosette", "strawberry-white-curl-pink"],
  Oreo: ["oreo-cookies-cream", "oreo-strawberry-dream"],
  Nutella: ["chocolate-hazelnut-round-cake", "chocolate-hazelnut"],
  Pistachio: ["pistachio-tiramisu-square-cake", "dubai-chocolate-square-cake"],
  Mango: ["simply-mango-cream", "mango-white-choc-dream"],
  "Red Velvet": ["red-velvet-rose", "red-velvet-berry-burst"],
  Tiramisu: ["berry-bliss-tiramisu-cake", "nutty-pistachio-tiramisu-cake"],
  "Dubai Chocolate": ["dubai-chocolate-cake", "dubai-chocolate-square-cake"],
  "Caramel Crunch": ["caramel-crunch-love-cake", "caramel-cream-with-chocolate-rolo"],
  Berries: ["red-velvet-berry-burst", "strawberry-curl-cake"],
  Coconut: ["coconut-hero-cake", "coconut-berry-corner"],
  "Exotic Fruit": ["mango-hazelnut-crunch", "coconut-fruit-combo"],
  Hazelnut: ["chocolate-hazelnut-round-cake", "chocolate-hazelnut"],
};

const DESIGN_SLUGS: Record<string, string[]> = {
  "Kids Cakes": ["peppa-pig-themed-cake", "disney-princess-kids-cake"],
  "Number Cakes": ["hazelnut-number", "customised-number-cake"],
  "Round Cakes": ["classic-rosette"],
  "Square Cakes": ["dubai-chocolate-square-cake", "pistachio-tiramisu-square-cake"],
  "Heart Cakes": ["chocolate-heart-with-strawberries", "berry-chocolate-hazelnut-heart-cake"],
  "Photo Cakes": ["dubai-chocolate-photo-cake"],
  "Doll Cakes": ["my-little-princess", "disney-princess-kids-cake"],
  "Vintage Cakes": ["vintage-cherry-heart-cake", "champagne-pearl-vintage-heart-cake"],
  "Sprinkle Cakes": ["pink-pearl-sprinkles-cake", "galaxy-sprinkles-cake"],
  "Tall Cakes": ["ombre-pink-pearl-tall-cake"],
  "Butterfly Cakes": ["blue-sky-butterfly-cake", "pretty-in-pink-butterfly-cake"],
};

function pickUniqueCover(
  slugs: string[],
  cakes: Cake[],
  usedSlugs: Set<string>,
  usedImages: Set<string>,
  allowAnyCake = false
): string | undefined {
  for (const slug of slugs) {
    if (usedSlugs.has(slug)) continue;
    const cake = cakes.find(
      (c) => c.slug === slug && c.image_url && (allowAnyCake || isRealCake(c))
    );
    if (!cake) continue;
    const key = imageKey(cake.image_url);
    if (usedImages.has(key)) continue;
    usedSlugs.add(slug);
    usedImages.add(key);
    return toHdCakeImage(cake.image_url);
  }
  return undefined;
}

function buildUniqueOccasionCovers(cakes: Cake[]): Record<string, string> {
  const covers: Record<string, string> = {};
  const usedSlugs = new Set<string>();
  const usedImages = new Set<string>();

  for (const { occasion, slugs } of OCCASION_COVER_SLUGS) {
    const url = pickUniqueCover(slugs, cakes, usedSlugs, usedImages);
    if (url) covers[occasion] = url;
  }

  return covers;
}

function buildCovers(
  map: Record<string, string[]>,
  cakes: Cake[],
  allowAnyCake = false
): Record<string, string> {
  const covers: Record<string, string> = {};
  const usedSlugs = new Set<string>();
  const usedImages = new Set<string>();

  for (const [key, slugs] of Object.entries(map)) {
    const url = pickUniqueCover(slugs, cakes, usedSlugs, usedImages, allowAnyCake);
    if (url) covers[key] = url;
  }
  return covers;
}

let occasionCache: Record<string, string> | null = null;
let flavourCache: Record<string, string> | null = null;
let designCache: Record<string, string> | null = null;

export function getOccasionCoverImage(occasion: string): string | undefined {
  if (!occasionCache) {
    occasionCache = buildUniqueOccasionCovers(loadCakes());
  }
  return occasionCache[occasion];
}

export function getFlavourCoverImage(flavour: string): string | undefined {
  if (!flavourCache) {
    flavourCache = buildCovers(FLAVOUR_SLUGS, loadCakes(), true);
  }
  return flavourCache[flavour];
}

export function getDesignCoverImage(design: string): string | undefined {
  if (!designCache) {
    designCache = buildCovers(DESIGN_SLUGS, loadCakes(), true);
  }
  return designCache[design];
}
