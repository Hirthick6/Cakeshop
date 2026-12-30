"use client";

import Image from "next/image";
import Link from "next/link";
import type { Cake } from "@/lib/types";
import { cakeWhatsappLink } from "@/lib/config";
import { slugForOccasion, slugForDesign } from "@/lib/categories";
import { toHdCakeImage } from "@/lib/image-utils";
import { useCart } from "@/context/CartContext";

interface CakeCardProps {
  cake: Cake;
}

export default function CakeCard({ cake }: CakeCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-border card-hover">
      <Link href={`/cakes/${cake.slug}`} className="block relative aspect-square overflow-hidden bg-cream shrink-0">
        <Image
          src={toHdCakeImage(cake.image_url)}
          alt={cake.name}
          fill
          loading="lazy"
          quality={78}
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {cake.featured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-primary text-white text-xs font-semibold rounded-full shadow-sm">
            Featured
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1.5 mb-2">
          <Link
            href={`/occasion/${slugForOccasion(cake.occasion)}`}
            className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-lavender text-primary rounded-full hover:bg-primary hover:text-white transition-colors"
          >
            {cake.occasion}
          </Link>
          <Link
            href={`/design/${slugForDesign(cake.design)}`}
            className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-cream text-muted rounded-full hover:bg-primary hover:text-white transition-colors"
          >
            {cake.design}
          </Link>
        </div>

        <Link href={`/cakes/${cake.slug}`}>
          <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 min-h-[3.25rem]">
            {cake.name}
          </h3>
        </Link>

        <p className="text-sm text-muted mt-1 line-clamp-2">{cake.description}</p>

        <div className="flex items-center justify-between gap-2 mt-auto pt-4">
          <button
            onClick={() => addToCart({
              id: cake.id,
              name: cake.name,
              slug: cake.slug,
              price: cake.price,
              image_url: cake.image_url,
              type: "cake"
            })}
            className="px-3.5 py-1.5 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-full text-xs font-bold transition-all duration-300 active:scale-95 shadow-sm cursor-pointer"
          >
            Add to Cart
          </button>
          <a
            href={cakeWhatsappLink(cake.name, {
              category: cake.occasion,
              flavour: cake.flavour,
              url: `/cakes/${cake.slug}`,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-whatsapp hover:underline"
          >
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
