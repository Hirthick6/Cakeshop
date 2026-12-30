import type { Testimonial } from "@/lib/types";
import { Star } from "lucide-react";

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="bg-white rounded-2xl border border-primary/15 p-6 sm:p-7 shadow-sm card-hover h-full flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-accent text-accent" />
          ))}
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-glow text-primary-dark border border-primary/15">
          Sample
        </span>
      </div>
      <p className="text-foreground/80 text-sm sm:text-[15px] leading-relaxed flex-1">
        &ldquo;{testimonial.text}&rdquo;
      </p>
      <div className="mt-6 pt-4 border-t border-primary/10">
        <p className="font-serif text-base font-semibold text-foreground">{testimonial.name}</p>
        <p className="text-xs sm:text-sm text-muted">{testimonial.location}</p>
        <p className="text-xs font-medium text-primary-dark mt-1">{testimonial.cake}</p>
      </div>
    </article>
  );
}
