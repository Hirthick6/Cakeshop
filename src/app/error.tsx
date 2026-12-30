"use client";

import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="py-20 sm:py-28 bg-cream">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Something Went Wrong
        </h1>
        <p className="text-muted text-sm sm:text-base leading-relaxed mb-8">
          We ran into a temporary issue loading this page. Please try again or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold shadow-sm hover:bg-primary-dark transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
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
