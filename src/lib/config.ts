export const siteConfig = {
  name: "Mariyam Joanna Cake Studio",
  tagline: "Bespoke Cakes & Celebrations",
  description:
    "Handcrafted premium cakes for every celebration in Coimbatore, Tamil Nadu, India. Browse our exquisite collection and enquire via WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "919342132678",
  phone: "+91 93421 32678",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com",
  city: "Coimbatore",
  state: "Tamil Nadu",
  country: "India",
  address: "Coimbatore, Tamil Nadu, India",
  hours: "Mon–Sat: 9am–6pm | Sun: 10am–4pm",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
} as const;

export function whatsappLink(message?: string) {
  const text = message
    ? encodeURIComponent(message)
    : encodeURIComponent(
        `Hello ${siteConfig.name},\nI'd like to enquire about your cakes. Please share further details.\nThank you.`
      );
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
}

export interface CakeEnquiryDetails {
  category?: string;
  price?: string;
  url?: string;
  size?: string;
  flavour?: string;
  quantity?: number;
  date?: string;
  notes?: string;
}

export function cakeWhatsappLink(
  cakeName: string,
  priceOrDetails?: string | CakeEnquiryDetails,
  extra?: CakeEnquiryDetails
) {
  const details: CakeEnquiryDetails =
    typeof priceOrDetails === "string"
      ? { ...extra }
      : { ...priceOrDetails, ...extra };

  const lines = [
    `Hello ${siteConfig.name},`,
    "",
    "I am interested in ordering a cake.",
    "",
    `Cake Name: ${cakeName}`,
  ];
  if (details.category) lines.push(`Category: ${details.category}`);
  if (details.flavour) lines.push(`Flavour: ${details.flavour}`);
  if (details.size) lines.push(`Size: ${details.size}`);
  if (details.quantity) lines.push(`Quantity: ${details.quantity}`);
  if (details.date) lines.push(`Required Date: ${details.date}`);
  if (details.notes) lines.push(`Requirements: ${details.notes}`);
  lines.push("", "Please share further details.", "", "Thank you.");

  return whatsappLink(lines.join("\n"));
}
