"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { CalendarHeart, Layers, Palette, Sparkles } from "lucide-react";
import { OCCASIONS, DESIGNS, FLAVOURS, SHAPES } from "@/lib/categories";

const CATEGORIES = [
  {
    key: "occasion",
    title: "Occasion",
    prompt: "Choose an occasion",
    icon: CalendarHeart,
    options: OCCASIONS.map((o) => ({ value: o.name, label: o.name })),
  },
  {
    key: "design",
    title: "Design",
    prompt: "Choose a design",
    icon: Palette,
    options: DESIGNS.map((d) => ({ value: d.name, label: d.name })),
  },
  {
    key: "flavour",
    title: "Flavour",
    prompt: "Choose a flavour",
    icon: Sparkles,
    options: FLAVOURS.map((f) => ({ value: f.name, label: f.name })),
  },
  {
    key: "shape",
    title: "Shape",
    prompt: "Choose a shape",
    icon: Layers,
    options: SHAPES.map((s) => ({ value: s, label: s })),
  },
] as const;

export default function CakeFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const update = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams();
      if (value) params.set(key, value);
      const query = params.toString();
      router.push(query ? `/cakes?${query}` : "/cakes");
    },
    [router]
  );

  const activeKey = CATEGORIES.find((c) => searchParams.get(c.key))?.key;

  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
          Explore by Category
        </h2>
        <p className="mt-2 text-sm sm:text-base text-muted">
          Choose one category at a time — each works independently
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
        {CATEGORIES.map(({ key, title, prompt, icon: Icon, options }) => {
          const selected = searchParams.get(key) || "";
          const isActive = activeKey === key;

          return (
            <div
              key={key}
              className={`rounded-2xl border p-5 sm:p-6 transition-all duration-200 ${
                isActive
                  ? "border-primary/40 bg-gradient-to-br from-rose-glow to-white shadow-md ring-1 ring-primary/20"
                  : "border-border bg-white hover:border-primary/20 hover:shadow-sm"
              }`}
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${
                    isActive ? "bg-primary text-white" : "bg-cream text-primary-dark"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
                    Browse by
                  </p>
                  <h3 className="font-display text-lg font-bold text-foreground">{title}</h3>
                </div>
              </div>

              <label className="sr-only" htmlFor={`choose-${key}`}>
                {prompt}
              </label>
              <select
                id={`choose-${key}`}
                value={selected}
                onChange={(e) => update(key, e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 ${
                  isActive
                    ? "border-primary/30 bg-white text-primary-dark"
                    : "border-border bg-cream text-foreground/80"
                }`}
              >
                <option value="">{prompt}</option>
                {options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
}
