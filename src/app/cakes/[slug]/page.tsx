import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, AlertTriangle } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";
import { ProductStructuredData } from "@/components/StructuredData";
import PageHero from "@/components/PageHero";
import CakeCard from "@/components/CakeCard";
import { getCakeBySlug, getAllSlugs, getCakesByDesign } from "@/lib/cakes";
import { cakeWhatsappLink } from "@/lib/config";
import { slugForOccasion, slugForDesign, slugForFlavour } from "@/lib/categories";
import { toHdCakeImage } from "@/lib/image-utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cake = getCakeBySlug(slug);
  if (!cake) return { title: "Cake Not Found" };

  return {
    title: cake.seo_title,
    description: cake.seo_description,
    openGraph: {
      title: cake.seo_title,
      description: cake.seo_description,
      images: [{ url: cake.image_url, alt: cake.name }],
    },
  };
}

export default async function CakeDetailPage({ params }: Props) {
  const { slug } = await params;
  const cake = getCakeBySlug(slug);
  if (!cake) notFound();

  const related = getCakesByDesign(cake.design)
    .filter((c) => c.slug !== cake.slug)
    .slice(0, 4);

  return (
    <>
      <ProductStructuredData cake={cake} />

      <PageHero
        title={cake.name}
        image={toHdCakeImage(cake.image_url)}
        breadcrumbs={[
          { label: "Cake Collection", href: "/cakes" },
          { label: cake.name },
        ]}
      />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-cream border border-border">
                <Image
                  src={toHdCakeImage(cake.image_url)}
                  alt={cake.name}
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {cake.gallery_images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {cake.gallery_images.map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-square rounded-xl overflow-hidden border border-border"
                    >
                      <Image src={toHdCakeImage(img)} alt={`${cake.name} ${i + 1}`} fill className="object-cover object-center" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <Link
                  href={`/occasion/${slugForOccasion(cake.occasion)}`}
                  className="px-3 py-1 bg-lavender text-primary text-xs font-semibold rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  {cake.occasion}
                </Link>
                <Link
                  href={`/design/${slugForDesign(cake.design)}`}
                  className="px-3 py-1 bg-cream text-muted text-xs font-semibold rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  {cake.design}
                </Link>
                <Link
                  href={`/flavour/${slugForFlavour(cake.flavour)}`}
                  className="px-3 py-1 bg-cream text-muted text-xs font-semibold rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  {cake.flavour}
                </Link>
                <span className="px-3 py-1 bg-cream text-muted text-xs font-semibold rounded-full">
                  {cake.shape}
                </span>
              </div>

              <p className="text-foreground/80 leading-relaxed text-lg">{cake.description}</p>

              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="font-semibold text-sm uppercase tracking-wider text-muted mb-3">
                    Available Sizes
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {cake.sizes.map((size) => (
                      <li
                        key={size}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-cream rounded-lg text-sm"
                      >
                        <Check className="w-4 h-4 text-primary" />
                        {size}
                      </li>
                    ))}
                  </ul>
                </div>

                {cake.flavours.length > 1 && (
                  <div>
                    <h3 className="font-semibold text-sm uppercase tracking-wider text-muted mb-3">
                      Flavours
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {cake.flavours.map((f) => (
                        <Link
                          key={f}
                          href={`/flavour/${slugForFlavour(f)}`}
                          className="px-3 py-1.5 bg-lavender/50 text-primary text-sm rounded-lg hover:bg-primary hover:text-white transition-colors"
                        >
                          {f}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {cake.allergens.length > 0 && (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                    <div className="flex items-center gap-2 text-amber-800 font-semibold text-sm mb-2">
                      <AlertTriangle className="w-4 h-4" />
                      Allergen Information
                    </div>
                    <p className="text-sm text-amber-700">
                      May contain: {cake.allergens.join(", ")}. Please enquire for full allergen details.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <AddToCartButton
                  item={{
                    id: cake.id,
                    name: cake.name,
                    slug: cake.slug,
                    price: cake.price,
                    image_url: cake.image_url,
                    type: "cake"
                  }}
                  className="flex-1 py-4 text-base"
                />
                <a
                  href={cakeWhatsappLink(cake.name, {
                    category: cake.occasion,
                    flavour: cake.flavour,
                    notes: `Design: ${cake.design}`,
                    url: `/cakes/${cake.slug}`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-whatsapp text-white font-semibold rounded-full hover:brightness-110 transition-all duration-300"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-20">
              <h2 className="font-serif text-2xl font-bold mb-8">You May Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map((c) => (
                  <CakeCard key={c.id} cake={c} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
