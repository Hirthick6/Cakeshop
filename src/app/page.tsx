import Link from "next/link";
import { ArrowRight, Clock, Heart, Sparkles } from "lucide-react";
import CakeCard from "@/components/CakeCard";
import CategoryCard from "@/components/CategoryCard";
import HomeHero from "@/components/HomeHero";
import SectionHeading from "@/components/SectionHeading";
import TestimonialCard from "@/components/TestimonialCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getFeaturedCakes, getOccasionCoverImage } from "@/lib/cakes";
import { OCCASIONS } from "@/lib/categories";
import { testimonials } from "@/lib/content";
import { siteConfig } from "@/lib/config";

export default function HomePage() {
  const featured = getFeaturedCakes(8);

  const allOccasions = OCCASIONS.filter((o) => o.slug !== "party").map((o) => ({
    ...o,
    image: getOccasionCoverImage(o.name),
  }));

  const whyChoose = [
    { icon: Sparkles, title: "Premium Quality", desc: "Handcrafted with the finest ingredients" },
    { icon: Heart, title: "Made with Love", desc: "Every cake is a work of edible art" },
    { icon: Clock, title: "Fresh Daily", desc: "Baked fresh for your celebration" },
  ];

  return (
    <>
      <HomeHero />

      {/* Featured Cakes */}
      <section className="py-10 sm:py-14 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Featured Cakes" subtitle="Our most popular handcrafted creations" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((cake) => (
              <CakeCard key={cake.id} cake={cake} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/cakes" className="inline-flex items-center gap-2 text-primary-dark font-bold hover:gap-3 transition-all">
              View All Cakes <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Shop by Occasion */}
      <section className="py-24 sm:py-28 bg-rose-glow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            large
            title="Shop by Occasion"
            subtitle="Find the perfect cake for your celebration"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {allOccasions.map((cat) => (
              <CategoryCard
                key={cat.slug}
                size="large"
                category={cat}
                href={`/occasion/${cat.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            large
            title="Why Choose Us"
            subtitle={`${siteConfig.name} — unforgettable celebrations`}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {whyChoose.map((item) => (
              <div
                key={item.title}
                className="text-center p-8 sm:p-10 rounded-3xl bg-white border border-border card-hover shadow-sm"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary-bright/30 text-primary-dark mb-6">
                  <item.icon className="w-8 h-8 sm:w-9 sm:h-9" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground">{item.title}</h3>
                <p className="font-sans text-sm sm:text-base text-muted mt-3 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Customer Reviews"
            subtitle="Happy moments shared by our customers across Coimbatore & Tamil Nadu."
          />
          <p className="text-center text-xs text-muted -mt-6 mb-8">
            Sample demonstration reviews shown below — replace with verified customer feedback when available.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 6).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/testimonials" className="inline-flex items-center gap-2 text-primary-dark font-semibold hover:gap-3 transition-all">
              Read All Reviews <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary via-primary-bright to-primary-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.015em] leading-[1.18] text-white drop-shadow-sm">
            Ready for Your Dream Custom Cake?
          </h2>
          <p className="mt-4 text-white/95 text-base sm:text-lg leading-relaxed">
            Share your celebration idea with {siteConfig.name} on WhatsApp — handcrafted fresh in Coimbatore.
          </p>
          <div className="mt-8">
            <WhatsAppButton
              label="Start Your Enquiry"
              className="!bg-white !text-primary-dark hover:!bg-rose-glow text-base px-8 py-4 font-bold shadow-lg"
            />
          </div>
        </div>
      </section>
    </>
  );
}
