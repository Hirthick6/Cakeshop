import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export default function PageHero({ title, subtitle, image, breadcrumbs = [] }: PageHeroProps) {
  return (
    <section className="relative h-[220px] sm:h-[270px] lg:h-[310px] overflow-hidden bg-[#f8e7ec]">
      {image ? (
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={82}
          priority
        />
      ) : (
        <div className="absolute inset-0 gradient-light-pink" />
      )}

      {/* Subtle light scrim so natural cake colours stay vibrant while text remains readable */}
      {image && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-black/20" />
      )}

      {breadcrumbs.length > 0 && (
        <div className="absolute top-3 sm:top-4 inset-x-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        </div>
      )}

      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center items-center text-center pt-7 sm:pt-4">
        <div
          className={`px-6 py-4 rounded-2xl max-w-2xl ${
            image ? "bg-black/20 backdrop-blur-[2px]" : ""
          }`}
        >
          <h1
            className={`font-serif text-2xl sm:text-4xl lg:text-5xl font-bold leading-snug ${
              image ? "text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.4)]" : "text-primary-dark"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-2 text-xs sm:text-sm lg:text-base leading-relaxed max-w-xl mx-auto ${
                image ? "text-white/95 [text-shadow:0_1px_6px_rgba(0,0,0,0.4)]" : "text-foreground/80"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
