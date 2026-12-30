import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CategoryCard from "@/components/CategoryCard";
import SectionHeading from "@/components/SectionHeading";
import { DESIGNS } from "@/lib/categories";
import { getDesignCoverImage } from "@/lib/cakes";

export const metadata: Metadata = {
  title: "Cakes by Design",
  description: "Explore ice cream cakes by design — kids cakes, number cakes, heart cakes, photo cakes, and more.",
};

export default function DesignsPage() {
  const categories = DESIGNS.map((d) => ({
    ...d,
    image: getDesignCoverImage(d.name),
  }));

  return (
    <>
      <PageHero
        title="By Design"
        subtitle="Stunning designs crafted for every celebration"
        image={getDesignCoverImage("Heart Cakes")}
        breadcrumbs={[{ label: "By Design" }]}
      />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Choose Your Design"
            subtitle="From elegant vintage to fun character themes"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.slug}
                category={cat}
                href={`/design/${cat.slug}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
