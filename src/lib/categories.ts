import type { CategoryItem } from "./types";

export const OCCASIONS: CategoryItem[] = [
  { name: "Birthday", slug: "birthday", description: "Celebrate life's sweetest moments with our birthday ice cream cakes." },
  { name: "Party", slug: "party", description: "Show-stopping party cakes for gatherings of every size." },
  { name: "Father's Day", slug: "fathers-day", description: "Treat Dad to a decadent ice cream cake he'll never forget." },
  { name: "Mother's Day", slug: "mothers-day", description: "Elegant cakes crafted with love for the most special woman." },
  { name: "Graduation", slug: "graduation", description: "Mark academic achievements with a celebratory centrepiece." },
  { name: "Baby Shower", slug: "baby-shower", description: "Sweet welcomes for little ones with charming designs." },
  { name: "Anniversary", slug: "anniversary", description: "Romantic ice cream cakes for years of cherished memories." },
  { name: "Wedding", slug: "wedding", description: "Stunning tiered creations for your perfect day." },
  { name: "Christmas", slug: "christmas", description: "Festive flavours and designs for the holiday season." },
  { name: "Valentine's Day", slug: "valentines-day", description: "Heart-shaped delights for the ones you love." },
];

export const DESIGNS: CategoryItem[] = [
  { name: "Kids Cakes", slug: "kids-cakes", description: "Fun character-themed cakes children adore." },
  { name: "Number Cakes", slug: "number-cakes", description: "Personalised number cakes for milestone birthdays." },
  { name: "Round Cakes", slug: "round-cakes", description: "Classic round ice cream cakes for any occasion." },
  { name: "Square Cakes", slug: "square-cakes", description: "Modern square designs with clean, contemporary lines." },
  { name: "Heart Cakes", slug: "heart-cakes", description: "Romantic heart-shaped cakes for special moments." },
  { name: "Photo Cakes", slug: "photo-cakes", description: "Personalised edible photo prints on premium cakes." },
  { name: "Doll Cakes", slug: "doll-cakes", description: "Princess gown doll cakes for magical celebrations." },
  { name: "Vintage Cakes", slug: "vintage-cakes", description: "Timeless vintage piping and pearl decorations." },
  { name: "Sprinkle Cakes", slug: "sprinkle-cakes", description: "Colourful sprinkle-covered cakes full of joy." },
  { name: "Tall Cakes", slug: "tall-cakes", description: "Impressive tall and tiered statement cakes." },
  { name: "Butterfly Cakes", slug: "butterfly-cakes", description: "Whimsical butterfly-shaped cakes of beauty." },
];

export const FLAVOURS: CategoryItem[] = [
  { name: "Chocolate", slug: "chocolate", description: "Rich, decadent chocolate ice cream cakes." },
  { name: "Vanilla", slug: "vanilla", description: "Classic creamy vanilla perfection." },
  { name: "Oreo", slug: "oreo", description: "Cookies and cream indulgence with Oreo." },
  { name: "Nutella", slug: "nutella", description: "Hazelnut chocolate spread heaven." },
  { name: "Pistachio", slug: "pistachio", description: "Elegant pistachio with a nutty finish." },
  { name: "Mango", slug: "mango", description: "Tropical mango freshness in every bite." },
  { name: "Red Velvet", slug: "red-velvet", description: "Luxurious red velvet with cream cheese." },
  { name: "Tiramisu", slug: "tiramisu", description: "Italian-inspired coffee and mascarpone delight." },
  { name: "Dubai Chocolate", slug: "dubai-chocolate", description: "Trending Dubai chocolate with pistachio kunafa." },
  { name: "Caramel Crunch", slug: "caramel-crunch", description: "Buttery caramel with a satisfying crunch." },
  { name: "Berries", slug: "berries", description: "Fresh berry flavours bursting with sweetness." },
  { name: "Coconut", slug: "coconut", description: "Tropical coconut creaminess." },
  { name: "Exotic Fruit", slug: "exotic-fruit", description: "Passion fruit, kiwi, and tropical blends." },
  { name: "Hazelnut", slug: "hazelnut", description: "Roasted hazelnut with Ferrero-style luxury." },
];

export const SHAPES = ["Round", "Square", "Heart", "Number", "Tall", "Butterfly", "Tiered", "Platter"];

export function occasionBySlug(slug: string) {
  return OCCASIONS.find((o) => o.slug === slug);
}

export function designBySlug(slug: string) {
  return DESIGNS.find((d) => d.slug === slug);
}

export function flavourBySlug(slug: string) {
  return FLAVOURS.find((f) => f.slug === slug);
}

export function slugForOccasion(name: string) {
  return OCCASIONS.find((o) => o.name === name)?.slug || name.toLowerCase().replace(/'/g, "").replace(/\s+/g, "-");
}

export function slugForDesign(name: string) {
  return DESIGNS.find((d) => d.name === name)?.slug || name.toLowerCase().replace(/\s+/g, "-");
}

export function slugForFlavour(name: string) {
  return FLAVOURS.find((f) => f.name === name)?.slug || name.toLowerCase().replace(/\s+/g, "-");
}
