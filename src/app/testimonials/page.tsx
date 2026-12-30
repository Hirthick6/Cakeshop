import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TestimonialCard from "@/components/TestimonialCard";
import SectionHeading from "@/components/SectionHeading";
import { testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Read what our customers say about our premium ice cream cakes.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Testimonials"
        subtitle="Loved by customers across Coimbatore & Tamil Nadu"
        breadcrumbs={[{ label: "Testimonials" }]}
      />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Customer Reviews"
            subtitle="Happy moments shared by our customers across Coimbatore & Tamil Nadu."
          />
          <div className="mb-8 p-4 rounded-2xl bg-rose-glow border border-primary/20 text-center text-xs sm:text-sm text-foreground/80 max-w-2xl mx-auto">
            <strong>Demonstration Content:</strong> The reviews shown below are sample placeholders written to reflect our local Coimbatore &amp; Tamil Nadu audience. Replace them with verified customer reviews inside <code className="px-1.5 py-0.5 bg-white rounded text-primary-dark">src/lib/content.ts</code>.
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
