import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CategoryCard from "@/components/CategoryCard";
import SectionHeading from "@/components/SectionHeading";
import { OCCASIONS } from "@/lib/categories";
import { getOccasionCoverImage } from "@/lib/cakes";

export const metadata: Metadata = {
  title: "Cakes by Occasion",
  description: "Find the perfect ice cream cake for every occasion — birthdays, weddings, anniversaries, and more.",
};

export default function OccasionsPage() {
  const categories = OCCASIONS.map((o) => ({
    ...o,
    image: getOccasionCoverImage(o.name),
  }));

  return (
    <>
      <PageHero
        title="By Occasion"
        subtitle="Celebrate life's special moments with the perfect cake"
        image={getOccasionCoverImage("Birthday")}
        breadcrumbs={[{ label: "By Occasion" }]}
      />
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Choose Your Occasion"
            subtitle="From birthdays to weddings, we have a cake for every celebration"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.slug}
                category={cat}
                href={`/occasion/${cat.slug}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
