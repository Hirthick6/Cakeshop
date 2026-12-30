import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CakeCard from "@/components/CakeCard";
import PageHero from "@/components/PageHero";
import { occasionBySlug, OCCASIONS } from "@/lib/categories";
import { getCakesByOccasion, getOccasionCoverImage } from "@/lib/cakes";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return OCCASIONS.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = occasionBySlug(slug);
  if (!cat) return { title: "Occasion Not Found" };
  return {
    title: `${cat.name} Cakes`,
    description: cat.description,
  };
}

export default async function OccasionCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = occasionBySlug(slug);
  if (!category) notFound();

  const cakes = getCakesByOccasion(category.name);

  return (
    <>
      <PageHero
        title={category.name}
        subtitle={category.description}
        image={getOccasionCoverImage(category.name)}
        breadcrumbs={[
          { label: "By Occasion", href: "/occasion" },
          { label: category.name },
        ]}
      />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {cakes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cakes.map((cake) => (
                <CakeCard key={cake.id} cake={cake} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted text-lg">No cakes in this category yet.</p>
              <Link href="/cakes" className="mt-4 inline-block text-primary font-semibold">
                Browse all cakes
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
