export interface Cake {
  id: string;
  name: string;
  slug: string;
  occasion: string;
  design: string;
  flavour: string;
  flavours: string[];
  shape: string;
  description: string;
  price: string;
  image_url: string;
  gallery_images: string[];
  featured: boolean;
  available: boolean;
  sizes: string[];
  allergens: string[];
  seo_title: string;
  seo_description: string;
  category?: string;
  page_url?: string;
  occasions?: string[];
}

export interface CategoryItem {
  name: string;
  slug: string;
  description: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  cake: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
