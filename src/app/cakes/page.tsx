import type { Metadata } from "next";
import Link from "next/link";
import CakeCard from "@/components/CakeCard";
import CategoryCard from "@/components/CategoryCard";
import CakePagination, { PAGE_SIZE } from "@/components/CakePagination";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { filterCakes, getOccasionCoverImage } from "@/lib/cakes";
import { OCCASIONS } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Cake Collection",
  description:
    "Explore our cake collections by occasion and browse all handcrafted cakes at Mariyam Joanna Cake Studio.",
};

interface Props {
  searchParams: Promise<{
    occasion?: string;
    design?: string;
    flavour?: string;
    shape?: string;
    search?: string;
    page?: string;
  }>;
}

export default async function CakesPage({ searchParams }: Props) {
  const params = await searchParams;
  const allCakes = filterCakes(params);
  const currentPage = Math.max(1, parseInt(params.page || "1", 10) || 1);
  const totalPages = Math.max(1, Math.ceil(allCakes.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const cakes = allCakes.slice(start, start + PAGE_SIZE);

  const hasActiveFilter = Boolean(
    params.occasion || params.design || params.flavour || params.shape || params.search
  );

  const collections = OCCASIONS.map((o) => ({
    ...o,
    name: `${o.name} Cakes`,
    image: getOccasionCoverImage(o.name),
  }));

  return (
    <>
      <PageHero
        title="Cake Collection"
        subtitle="Discover our handcrafted cakes for every celebration."
        image="/hero/studio-hero-2.jpg"
        breadcrumbs={[{ label: "Cake Collection" }]}
      />

      {/* Visual Cake Collections */}
      {!hasActiveFilter && (
        <section className="py-12 sm:py-16 bg-rose-glow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              large
              title="Explore Our Cake Collections"
              subtitle="Discover the perfect handcrafted cake for every celebration."
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {collections.map((cat) => (
                <CategoryCard
                  key={cat.slug}
                  category={cat}
                  href={`/occasion/${cat.slug}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Cakes Collection */}
      <section className="py-12 sm:py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={
              params.search
                ? `Search Results for "${params.search}"`
                : "All Cakes Collection"
            }
            subtitle={
              hasActiveFilter
                ? `Showing ${allCakes.length} ${allCakes.length === 1 ? "cake" : "cakes"}`
                : "Browse our full handcrafted range and enquire directly on WhatsApp."
            }
          />

          {hasActiveFilter && (
            <div className="text-center -mt-6 mb-8">
              <Link
                href="/cakes"
                className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-border text-sm font-semibold text-primary-dark hover:border-primary/40 transition-colors"
              >
                View All Cakes &amp; Collections
              </Link>
            </div>
          )}

          {cakes.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cakes.map((cake) => (
                  <CakeCard key={cake.id} cake={cake} />
                ))}
              </div>
              <CakePagination
                currentPage={safePage}
                totalItems={allCakes.length}
                params={params}
              />
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted">No cakes found in this category.</p>
              <Link href="/cakes" className="mt-4 inline-block text-primary-dark font-semibold hover:underline">
                View all cakes
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
