import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CategoryCard from "@/components/CategoryCard";
import SectionHeading from "@/components/SectionHeading";
import { FLAVOURS } from "@/lib/categories";
import { getFlavourCoverImage } from "@/lib/cakes";

export const metadata: Metadata = {
  title: "Cakes by Flavour",
  description: "Explore ice cream cakes by flavour — chocolate, vanilla, red velvet, hazelnut, and more.",
};

export default function FlavoursPage() {
  const categories = FLAVOURS.map((f) => ({
    ...f,
    image: getFlavourCoverImage(f.name),
  }));

  return (
    <>
      <PageHero
        title="By Flavour"
        subtitle="Indulge in your favourite flavours"
        image={getFlavourCoverImage("Chocolate")}
        breadcrumbs={[{ label: "By Flavour" }]}
      />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Choose Your Flavour"
            subtitle="From classic vanilla to trending Dubai chocolate"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.slug}
                category={cat}
                href={`/flavour/${cat.slug}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
