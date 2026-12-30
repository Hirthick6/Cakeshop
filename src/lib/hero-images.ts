export const DESIGN_HERO_IMAGES: Record<string, string> = {
  "heart-cakes":
    "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=1920&q=80",
  "kids-cakes":
    "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=1920&q=80",
  "number-cakes":
    "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1920&q=80",
  "tall-cakes":
    "https://images.unsplash.com/photo-1535254973040-607b474cb29d?w=1920&q=80",
  "wedding-cakes":
    "https://images.unsplash.com/photo-1535254973040-607b474cb29d?w=1920&q=80",
  "photo-cakes":
    "https://images.unsplash.com/photo-1562440493-64c9a111f713?w=1920&q=80",
  "sprinkle-cakes":
    "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80",
  "vintage-cakes":
    "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1920&q=80",
  "doll-cakes":
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=1920&q=80",
  default:
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=1920&q=80",
};

export const OCCASION_HERO_IMAGES: Record<string, string> = {
  birthday:
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1920&q=80",
  wedding:
    "https://images.unsplash.com/photo-1535254973040-607b474cb29d?w=1920&q=80",
  "valentines-day":
    "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=1920&q=80",
  anniversary:
    "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1920&q=80",
  default:
    "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=1920&q=80",
};

export function getDesignHeroImage(slug: string) {
  return DESIGN_HERO_IMAGES[slug] || DESIGN_HERO_IMAGES.default;
}

export function getOccasionHeroImage(slug: string) {
  return OCCASION_HERO_IMAGES[slug] || OCCASION_HERO_IMAGES.default;
}
