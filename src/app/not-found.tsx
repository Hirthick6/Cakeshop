import Link from "next/link";
import { Cake, Home } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28 bg-cream">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-glow border border-primary/20 text-primary-dark mb-6">
          <Cake className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Page Not Found
        </h1>
        <p className="text-muted text-sm sm:text-base leading-relaxed mb-8">
          The cake or category you&apos;re looking for is no longer available at {siteConfig.name}.
          Browse our current handcrafted collection below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/cakes"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold shadow-sm hover:bg-primary-dark transition-colors"
          >
            <Cake className="w-4 h-4" />
            Browse All Cakes
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-border text-foreground text-sm font-semibold hover:border-primary/40 hover:text-primary-dark transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
