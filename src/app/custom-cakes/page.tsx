import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, MessageCircle, Palette, FileText, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import CustomCakeForm from "@/components/CustomCakeForm";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig, whatsappLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Custom Cakes",
  description:
    "Order bespoke custom cakes in Coimbatore — birthday cakes, wedding cakes, anniversary cakes, photo cakes, number cakes, kids theme cakes and luxury designer cakes.",
};

const CUSTOM_CATEGORIES = [
  {
    title: "Birthday Custom Cakes",
    desc: "Tailored themes, colours, and flavours for unforgettable birthdays.",
    image: "/cakes/ombre-pink-pearl-tall-cake.webp",
    href: "/occasion/birthday",
  },
  {
    title: "Wedding Cakes",
    desc: "Graceful multi-tier floral and pearl wedding centrepieces.",
    image: "/cakes/white-pearl-wedding-cake.webp",
    href: "/occasion/wedding",
  },
  {
    title: "Anniversary Cakes",
    desc: "Romantic keepsake cakes crafted to celebrate your milestones.",
    image: "/cakes/champagne-pearl-vintage-heart-cake.webp",
    href: "/occasion/anniversary",
  },
  {
    title: "Kids Theme Cakes",
    desc: "Playful character and storybook designs children adore.",
    image: "/cakes/peppa-pig-themed-cake.webp",
    href: "/design/kids-cakes",
  },
  {
    title: "Photo Cakes",
    desc: "Crisp edible photo prints framed with delicate cream piping.",
    image: "/cakes/dubai-chocolate-photo-cake.webp",
    href: "/design/photo-cakes",
  },
  {
    title: "Number Cakes",
    desc: "Personalised milestone numbers styled with berries and chocolates.",
    image: "/cakes/hazelnut-number.webp",
    href: "/design/number-cakes",
  },
  {
    title: "Baby Shower Cakes",
    desc: "Soft pastel creations welcoming your little one in style.",
    image: "/cakes/classic-baby-shower.webp",
    href: "/occasion/baby-shower",
  },
  {
    title: "Luxury Designer Cakes",
    desc: "Statement tall tiers, pearl detailing, and premium finishes.",
    image: "/cakes/ombre-pink-pearl-tall-cake.webp",
    href: "/design/vintage-cakes",
  },
  {
    title: "Personalised Message Cakes",
    desc: "Hand-piped heartfelt notes on classic round, square, or heart cakes.",
    image: "/cakes/chocolate-heart-with-strawberries.webp",
    href: "/design/heart-cakes",
  },
];

const SHOWCASE_GALLERY = [
  { src: "/cakes/white-pearl-wedding-cake.webp", alt: "Elegant pearl wedding cake" },
  { src: "/cakes/champagne-pearl-vintage-heart-cake.webp", alt: "Champagne pearl vintage heart cake" },
  { src: "/cakes/ombre-pink-pearl-tall-cake.webp", alt: "Tall pink ombre pearl celebration cake" },
  { src: "/cakes/chocolate-heart-with-strawberries.webp", alt: "Chocolate heart cake with fresh strawberries" },
];

const PROCESS_STEPS = [
  {
    step: "1",
    icon: Palette,
    title: "Share Your Idea",
    desc: "Fill out the enquiry form or message us on WhatsApp with your occasion, flavour, size, and design details.",
  },
  {
    step: "2",
    icon: FileText,
    title: "Discuss Design and Confirm Details",
    desc: "We'll confirm your custom design details, serving size, delivery date, and availability directly on WhatsApp.",
  },
  {
    step: "3",
    icon: CheckCircle2,
    title: "Confirm Your Order",
    desc: "Approve the design and confirm your slot so we can bake your celebration cake fresh.",
  },
];

export default function CustomCakesPage() {
  return (
    <>
      {/* A. Custom Cakes Hero Banner */}
      <PageHero
        title="Custom Cakes"
        subtitle="Bespoke birthday, wedding, photo, number and designer cakes handcrafted in Coimbatore"
        image="/hero/studio-hero-2.jpg"
        breadcrumbs={[{ label: "Custom Cakes" }]}
      />

      {/* B. Create Your Dream Cake */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-glow border border-primary/20 text-primary-dark text-xs font-semibold mb-4">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                Bespoke Cake Creation
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Create Your Dream Cake
              </h2>
              <p className="text-foreground/80 leading-relaxed text-base sm:text-lg mb-6">
                Every celebration deserves something special. Share your vision with us and let{" "}
                <strong className="text-foreground">{siteConfig.name}</strong> create a beautiful custom cake designed especially for your occasion.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold shadow-sm hover:bg-primary-dark transition-colors"
                >
                  Start Custom Enquiry
                </a>
                <a
                  href={whatsappLink(
                    `Hello ${siteConfig.name},\nI'd like to discuss a custom cake design for my celebration.\nThank you.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-whatsapp text-white font-semibold shadow-sm hover:brightness-105 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {SHOWCASE_GALLERY.map((item) => (
                <div
                  key={item.src}
                  className="relative aspect-square rounded-2xl overflow-hidden bg-cream border border-border shadow-sm"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Custom Cake Design Categories */}
      <section className="py-14 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Custom Cake Design Categories"
            subtitle="Explore bespoke styles crafted for every milestone and celebration"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CUSTOM_CATEGORIES.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group bg-white rounded-2xl overflow-hidden border border-border card-hover flex flex-col"
              >
                <div className="relative aspect-square overflow-hidden bg-rose-glow/40">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-serif text-base font-bold text-foreground group-hover:text-primary-dark transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-muted mt-1.5 leading-relaxed flex-1">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* D & E. Custom Cake Enquiry Form + WhatsApp Integration */}
      <section id="enquiry-form" className="py-14 sm:py-20 bg-white scroll-mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Custom Cake Enquiry Form"
            subtitle="Tell us about your dream cake and send the details directly to our WhatsApp"
          />
          <div className="rounded-3xl bg-cream/60 border border-border p-6 sm:p-8 lg:p-10 shadow-sm">
            <CustomCakeForm />
          </div>
        </div>
      </section>

      {/* F. Custom Cake Process */}
      <section className="py-14 sm:py-20 bg-rose-glow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="How Custom Ordering Works"
            subtitle="Three simple steps to bring your celebration cake to life"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {PROCESS_STEPS.map((s) => (
              <div
                key={s.step}
                className="bg-white rounded-3xl border border-border p-7 text-center shadow-sm card-hover"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/15 text-primary-dark mb-4">
                  <s.icon className="w-7 h-7" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                  Step {s.step}
                </p>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={whatsappLink(
                `Hello ${siteConfig.name},\nI'd like to enquire about a custom cake order in Coimbatore.\nThank you.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-whatsapp text-white font-semibold shadow-md hover:brightness-105 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Enquire on WhatsApp ({siteConfig.phone})
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
