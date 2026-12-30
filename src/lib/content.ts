import type { Testimonial, BlogPost, FaqItem } from "./types";

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priya",
    location: "Coimbatore",
    rating: 5,
    text: "The birthday cake was beautifully designed and tasted amazing. Everyone at the party loved it. Thank you for making our celebration special!",
    cake: "Ombre Pink Pearl Tall Cake",
  },
  {
    id: "2",
    name: "Kavya",
    location: "Tiruppur",
    rating: 5,
    text: "Our wedding cake looked absolutely beautiful. The detailing was excellent, and the taste was wonderful too. Highly recommended!",
    cake: "Classic Cream Three Tier",
  },
  {
    id: "3",
    name: "Divya",
    location: "Coimbatore",
    rating: 5,
    text: "I ordered a customised cake for my daughter's birthday. The design was exactly what I wanted, and the service was excellent.",
    cake: "Peppa Pig Themed Cake",
  },
  {
    id: "4",
    name: "Anitha",
    location: "Erode",
    rating: 5,
    text: "The anniversary cake was beautifully decorated and delicious. The family loved it. We will definitely order again!",
    cake: "Chocolate Heart with Strawberries",
  },
  {
    id: "5",
    name: "Meena",
    location: "Pollachi",
    rating: 5,
    text: "Ordering through WhatsApp was very easy. The team understood my requirements and delivered a lovely cake.",
    cake: "Dubai Chocolate Cake",
  },
  {
    id: "6",
    name: "Lakshmi",
    location: "Coimbatore",
    rating: 5,
    text: "The cake was fresh, soft and beautifully presented. Very happy with the overall experience.",
    cake: "Champagne Pearl Vintage Heart Cake",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "choosing-perfect-birthday-cake",
    title: "How to Choose the Perfect Birthday Ice Cream Cake",
    excerpt: "From flavours to sizes, our guide helps you pick the ideal cake for any age and celebration.",
    content: "Birthday cakes are the centrepiece of any celebration. When choosing an ice cream cake, consider your guest count, dietary requirements, and the recipient's favourite flavours. Our most popular sizes range from 8-inch (serves 10) to 16-inch (serves 70). For children's parties, themed character cakes are always a hit, while adults often prefer elegant designs with premium flavours like Dubai Chocolate or Tiramisu.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    date: "2026-03-15",
    author: "Mariyam Joanna Cake Studio Team",
  },
  {
    id: "2",
    slug: "wedding-cake-trends-2026",
    title: "Wedding Cake Trends for 2026",
    excerpt: "Discover the latest trends in wedding ice cream cakes, from minimalist styles to floral tiered designs.",
    content: "This year's wedding cake trends embrace both classic elegance and bold creativity. Tiered ice cream cakes with fresh flowers remain timeless, while minimalist textured cakes offer a modern charm. Couples are also opting for unique flavour combinations — think pistachio and rose, or salted caramel with berries.",
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb29d?w=800&q=80",
    date: "2026-02-28",
    author: "Mariyam Joanna Cake Studio Team",
  },
  {
    id: "3",
    slug: "ice-cream-cake-storage-tips",
    title: "How to Store Your Ice Cream Cake",
    excerpt: "Keep your cake fresh and beautiful with these essential storage and serving tips.",
    content: "Ice cream cakes should be stored in the freezer until 15-20 minutes before serving. This allows the cake to soften slightly for easy slicing while maintaining its structure. Avoid leaving the cake at room temperature for extended periods. For photo cakes, collect your cake a few hours before the event for the best image quality.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    date: "2026-01-20",
    author: "Mariyam Joanna Cake Studio Team",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Can I order a cake online?",
    answer: "We are a showcase catalogue — orders are placed via WhatsApp. Simply browse our collection, find your perfect cake, and tap 'Contact on WhatsApp' to discuss your requirements with our team.",
  },
  {
    question: "How far in advance should I order?",
    answer: "We recommend ordering at least 48-72 hours in advance for standard cakes. Custom designs and wedding cakes may require 1-2 weeks notice. Contact us via WhatsApp for urgent requests.",
  },
  {
    question: "What sizes are available?",
    answer: "Most cakes are available from 8-inch (serves 10) to 16-inch (serves 70). Exact sizes vary by design — enquire via WhatsApp for specific cake availability.",
  },
  {
    question: "Do you deliver across Coimbatore?",
    answer: "We offer collection and local delivery options. Delivery availability depends on your location — please contact us via WhatsApp to confirm delivery to your area.",
  },
  {
    question: "Can you accommodate dietary requirements?",
    answer: "We offer a range of options and can discuss allergen information for each cake. Please mention any dietary requirements when enquiring via WhatsApp.",
  },
  {
    question: "Can I customise a cake design?",
    answer: "Absolutely! Visit our Custom Cakes page or contact us via WhatsApp with your ideas. We specialise in bespoke designs including photo cakes, number cakes, and personalised messages.",
  },
  {
    question: "How do I pay for my order?",
    answer: "Payment details are arranged directly with our team via WhatsApp after confirming your order. We accept bank transfer and card payments.",
  },
  {
    question: "What if I need to cancel or change my order?",
    answer: "Please contact us as soon as possible via WhatsApp. Cancellation policies vary depending on how far in advance your cake is scheduled.",
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
