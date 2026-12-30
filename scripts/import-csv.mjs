import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Papa from "papaparse";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const csvPath = path.resolve(__dirname, "../../cakes_data_full.csv");
const outPath = path.resolve(__dirname, "../data/cakes.json");

const OCCASIONS = [
  "Birthday", "Party", "Father's Day", "Mother's Day", "Graduation",
  "Baby Shower", "Anniversary", "Wedding", "Mehndi", "Christmas",
  "Valentine's Day", "New Year",
];

const DESIGNS = [
  "Bow Cakes", "Logo Cakes", "Kids Cakes", "Number Cakes", "Bento Cakes",
  "Round Cakes", "Square Cakes", "Heart Cakes", "Photo Cakes", "Naked Cakes",
  "Doll Cakes", "Vintage Cakes", "Sprinkle Cakes", "Tall Cakes",
  "Butterfly Cakes", "Safari Cakes", "Football Cakes",
];

const FLAVOURS = [
  "Chocolate", "Vanilla", "Oreo", "Nutella", "Pistachio", "Mango",
  "Red Velvet", "Tiramisu", "Dubai Chocolate", "Caramel Crunch",
  "Berries", "Coconut", "Exotic Fruit", "Hazelnut",
];

const SHAPES = ["Round", "Square", "Heart", "Number", "Tall", "Bento", "Butterfly", "Tiered", "Platter"];

const CATEGORY_TO_DESIGN = {
  "Logo Cakes": "Logo Cakes",
  "Kids": "Kids Cakes",
  "Naked Number Cakes": "Naked Cakes",
  "Number": "Number Cakes",
  "Bento Box": "Bento Cakes",
  "Round": "Round Cakes",
  "Heart": "Heart Cakes",
  "Photo Cakes": "Photo Cakes",
  "Doll Cakes": "Doll Cakes",
  "Vintage Cakes": "Vintage Cakes",
  "Sprinkle Cakes": "Sprinkle Cakes",
  "Tall Cakes": "Tall Cakes",
  "Butterfly": "Butterfly Cakes",
  "Football": "Football Cakes",
  "Tiered": "Tall Cakes",
};

const CATEGORY_TO_OCCASION = {
  Birthday: "Birthday",
  "By Occasion": "Party",
  His: "Birthday",
  Hers: "Birthday",
  Party: "Party",
  "Father's Day": "Father's Day",
  "Mother's Day": "Mother's Day",
  Graduation: "Graduation",
  "Baby Shower": "Baby Shower",
  Anniversary: "Anniversary",
  Wedding: "Wedding",
  Mehndi: "Mehndi",
  Christmas: "Christmas",
  "Valentine's Day": "Valentine's Day",
  "New Year": "New Year",
};

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function extractSlug(productUrl) {
  try {
    const u = new URL(productUrl);
    const parts = u.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || slugify(productUrl);
  } catch {
    return slugify(productUrl);
  }
}

function inferFromUrl(url, keywords) {
  const lower = url.toLowerCase();
  for (const [key, value] of Object.entries(keywords)) {
    if (lower.includes(key)) return value;
  }
  return null;
}

function inferOccasion(row) {
  const url = (row.page_url || "").toLowerCase();
  const name = (row.name || "").toLowerCase();
  const cat = row.category || "";

  if (CATEGORY_TO_OCCASION[cat]) return CATEGORY_TO_OCCASION[cat];

  const urlMap = {
    wedding: "Wedding",
    christmas: "Christmas",
    valentine: "Valentine's Day",
    "new-year": "New Year",
    "fathers-day": "Father's Day",
    "mothers-day": "Mother's Day",
    graduation: "Graduation",
    "baby-shower": "Baby Shower",
    anniversary: "Anniversary",
    mehndi: "Mehndi",
    birthday: "Birthday",
    party: "Party",
  };

  const fromUrl = inferFromUrl(url, urlMap);
  if (fromUrl) return fromUrl;

  if (name.includes("wedding")) return "Wedding";
  if (name.includes("graduation") || name.includes("graduate")) return "Graduation";
  if (name.includes("baby shower") || name.includes("baby boy") || name.includes("baby girl")) return "Baby Shower";
  if (name.includes("christmas")) return "Christmas";
  if (name.includes("valentine")) return "Valentine's Day";
  if (name.includes("anniversary")) return "Anniversary";
  if (name.includes("father")) return "Father's Day";
  if (name.includes("mother")) return "Mother's Day";
  if (name.includes("party") || name.includes("platter")) return "Party";

  return "Birthday";
}

function inferDesign(row) {
  const cat = row.category || "";
  const name = (row.name || "").toLowerCase();
  const url = (row.page_url || "").toLowerCase();

  if (CATEGORY_TO_DESIGN[cat]) return CATEGORY_TO_DESIGN[cat];

  if (name.includes("bow")) return "Bow Cakes";
  if (name.includes("logo") || name.includes("corporate")) return "Logo Cakes";
  if (name.includes("kids") || name.includes("themed") || name.includes("peppa") || name.includes("mickey") || name.includes("frozen") || name.includes("spiderman") || name.includes("unicorn")) return "Kids Cakes";
  if (name.includes("number")) return "Number Cakes";
  if (name.includes("bento")) return "Bento Cakes";
  if (name.includes("heart")) return "Heart Cakes";
  if (name.includes("photo")) return "Photo Cakes";
  if (name.includes("naked")) return "Naked Cakes";
  if (name.includes("doll") || name.includes("gown")) return "Doll Cakes";
  if (name.includes("vintage")) return "Vintage Cakes";
  if (name.includes("sprinkle")) return "Sprinkle Cakes";
  if (name.includes("tall") || name.includes("tier") || name.includes("two tier") || name.includes("three tier")) return "Tall Cakes";
  if (name.includes("butterfly")) return "Butterfly Cakes";
  if (name.includes("safari") || name.includes("lion king")) return "Safari Cakes";
  if (name.includes("football")) return "Football Cakes";
  if (name.includes("round")) return "Round Cakes";
  if (name.includes("square")) return "Square Cakes";

  if (url.includes("logo")) return "Logo Cakes";
  if (url.includes("kids")) return "Kids Cakes";
  if (url.includes("number")) return "Number Cakes";
  if (url.includes("bento")) return "Bento Cakes";
  if (url.includes("heart")) return "Heart Cakes";
  if (url.includes("photo")) return "Photo Cakes";
  if (url.includes("football")) return "Football Cakes";

  return "Round Cakes";
}

function inferFlavours(row) {
  const text = `${row.name} ${row.description}`.toLowerCase();
  const found = [];

  const keywords = {
    Chocolate: ["chocolate", "choc ", "cocoa"],
    Vanilla: ["vanilla", "victoria"],
    Oreo: ["oreo"],
    Nutella: ["nutella"],
    Pistachio: ["pistachio"],
    Mango: ["mango"],
    "Red Velvet": ["red velvet"],
    Tiramisu: ["tiramisu"],
    "Dubai Chocolate": ["dubai"],
    "Caramel Crunch": ["caramel crunch", "caramel"],
    Berries: ["berr", "strawberry", "raspberry", "blueberry", "blackberry"],
    Coconut: ["coconut"],
    "Exotic Fruit": ["kiwi", "pineapple", "exotic", "passion"],
    Hazelnut: ["hazelnut", "ferrero"],
  };

  for (const flavour of FLAVOURS) {
    const keys = keywords[flavour] || [flavour.toLowerCase()];
    if (keys.some((k) => text.includes(k))) found.push(flavour);
  }

  return found.length ? [...new Set(found)] : ["Vanilla"];
}

function inferShape(row) {
  const name = (row.name || "").toLowerCase();
  const design = inferDesign(row);

  if (name.includes("bento")) return "Bento";
  if (name.includes("heart")) return "Heart";
  if (name.includes("number")) return "Number";
  if (name.includes("square")) return "Square";
  if (name.includes("tall") || name.includes("tier")) return "Tall";
  if (name.includes("butterfly")) return "Butterfly";
  if (name.includes("platter")) return "Platter";
  if (name.includes("round")) return "Round";

  const designShape = {
    "Bento Cakes": "Bento",
    "Heart Cakes": "Heart",
    "Number Cakes": "Number",
    "Square Cakes": "Square",
    "Tall Cakes": "Tall",
    "Butterfly Cakes": "Butterfly",
    "Round Cakes": "Round",
  };

  return designShape[design] || "Round";
}

function inferSizes(description) {
  const match = description?.match(/(\d+)[- ]?inch/gi);
  if (match) return [...new Set(match.map((m) => m.replace(/\s/g, "")))];
  if (description?.toLowerCase().includes("bento") || description?.includes('4.5"')) return ['4.5"'];
  return ['8"', '10"', '12"'];
}

function inferAllergens(description) {
  const allergens = [];
  const text = (description || "").toLowerCase();
  if (text.includes("hazelnut") || text.includes("ferrero") || text.includes("nut")) allergens.push("Nuts");
  if (text.includes("milk") || text.includes("cream") || text.includes("butter")) allergens.push("Dairy");
  if (text.includes("gluten") || text.includes("wheat") || text.includes("speculoos") || text.includes("biscoff")) allergens.push("Gluten");
  if (text.includes("egg")) allergens.push("Eggs");
  if (text.includes("soy")) allergens.push("Soya");
  return allergens;
}

const SWEET_CATEGORIES = ["Eid Treats"];

function isSweetRow(row) {
  const cat = row.category || "";
  const name = (row.name || "").toLowerCase();
  if (SWEET_CATEGORIES.includes(cat)) return true;
  return /gulab jamun|motichoor|ladoo|barfi|mithai|tray of/i.test(name);
}

const csv = fs.readFileSync(csvPath, "utf-8");
const { data } = Papa.parse(csv, { header: true, skipEmptyLines: true });

const slugCounts = {};
const cakes = data
  .filter((row) => !isSweetRow(row))
  .map((row, index) => {
  let slug = extractSlug(row.product_url || row.name);
  if (slugCounts[slug]) {
    slugCounts[slug]++;
    slug = `${slug}-${slugCounts[slug]}`;
  } else {
    slugCounts[slug] = 1;
  }

  const occasion = inferOccasion(row);
  const design = inferDesign(row);
  const flavours = inferFlavours(row);
  const shape = inferShape(row);
  const description = row.description || "";

  return {
    id: String(index + 1),
    name: row.name,
    slug,
    occasion,
    design,
    flavour: flavours[0],
    flavours,
    shape,
    description,
    price: row.price || "",
    image_url: row.image_url || "",
    gallery_images: row.image_url ? [row.image_url] : [],
    featured: index < 8,
    available: true,
    sizes: inferSizes(description),
    allergens: inferAllergens(description),
    seo_title: `${row.name} | Premium Ice Cream Cake UK`,
    seo_description: description.slice(0, 155) + (description.length > 155 ? "…" : ""),
    category: row.category,
    page_url: row.page_url,
  };
});

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(cakes, null, 2));

console.log(`Imported ${cakes.length} cakes to ${outPath}`);
console.log("Occasions:", [...new Set(cakes.map((c) => c.occasion))].join(", "));
console.log("Designs:", [...new Set(cakes.map((c) => c.design))].join(", "));
