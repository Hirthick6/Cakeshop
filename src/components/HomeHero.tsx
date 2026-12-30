"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    src: "/hero/hero-1.png",
    alt: "Taste the Magic of Ice Cream Cakes — Rich milky rose ice cream cakes handcrafted for birthdays, weddings and every sweet celebration",
    bg: "#f9c6d6",
  },
  {
    src: "/hero/hero-2.png",
    alt: "Celebrate Love with Every Slice — Wedding and Anniversary ice cream cakes crafted for life's most beautiful moments",
    bg: "#8a4e50",
  },
  {
    src: "/hero/hero-3.png",
    alt: "Merry Christmas — Celebrate Love with Every Slice, festive wedding and anniversary ice cream cakes",
    bg: "#4a0b0d",
  },
  {
    src: "/hero/hero-6.png",
    alt: "Celebrate the Sweetest Beginning — Baby Shower and Gender Reveal ice cream cakes",
    bg: "#f7ecec",
  },
];

export default function HomeHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  return (
    <section
      className="relative w-full aspect-[12/5] overflow-hidden select-none"
      style={{ backgroundColor: SLIDES[current].bg }}
      aria-label="Promotional banners"
    >
      {SLIDES.map((slide, index) => {
        const isActive = index === current;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
            style={{ backgroundColor: slide.bg }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              quality={82}
              className="object-contain object-center"
            />
          </div>
        );
      })}

      {/* Previous / Next controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous banner"
        className="hidden sm:inline-flex items-center justify-center absolute left-3 lg:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-white/75 hover:bg-white text-primary-dark shadow-md backdrop-blur-xs transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next banner"
        className="hidden sm:inline-flex items-center justify-center absolute right-3 lg:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-white/75 hover:bg-white text-primary-dark shadow-md backdrop-blur-xs transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-black/20 backdrop-blur-xs">
        {SLIDES.map((s, index) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              index === current ? "w-7 bg-white shadow-sm" : "w-2 bg-white/60 hover:bg-white/90"
            }`}
            aria-label={`Show banner ${index + 1}`}
            aria-current={index === current ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
