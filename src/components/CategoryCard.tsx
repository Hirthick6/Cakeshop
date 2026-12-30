import Link from "next/link";
import Image from "next/image";
import type { CategoryItem } from "@/lib/types";

interface CategoryCardProps {
  category: CategoryItem;
  href: string;
  size?: "default" | "large";
}

export default function CategoryCard({ category, href, size = "default" }: CategoryCardProps) {
  const isLarge = size === "large";

  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden card-hover shadow-md border border-white/60 ${
        isLarge
          ? "rounded-3xl aspect-[4/5] sm:aspect-[3/4] min-h-[200px] sm:min-h-[240px]"
          : "rounded-2xl aspect-[4/3]"
      }`}
    >
      {category.image ? (
        <Image
          src={category.image}
          alt={category.name}
          fill
          loading="lazy"
          quality={78}
          sizes={isLarge ? "(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 16vw" : "(max-width: 768px) 50vw, 25vw"}
          className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-primary-light/35 to-primary/20" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      <div className={`absolute bottom-0 left-0 right-0 ${isLarge ? "p-5 sm:p-6" : "p-5"}`}>
        <h3
          className={`font-serif font-bold text-white leading-tight ${
            isLarge ? "text-lg sm:text-xl lg:text-2xl" : "text-xl"
          }`}
        >
          {category.name}
        </h3>
      </div>
    </Link>
  );
}
