"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Menu, X, Search } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { OCCASIONS, DESIGNS, FLAVOURS } from "@/lib/categories";
import { NavDropdown } from "./NavDropdown";

const occasionLinks = [
  ...OCCASIONS.map((o) => ({ href: `/occasion/${o.slug}`, label: o.name })),
  { href: "/occasion", label: "View All Occasions →" },
];

const designLinks = [
  ...DESIGNS.map((d) => ({ href: `/design/${d.slug}`, label: d.name })),
  { href: "/design", label: "View All Designs →" },
];

const flavourLinks = [
  ...FLAVOURS.map((f) => ({ href: `/flavour/${f.slug}`, label: f.name })),
  { href: "/flavour", label: "View All Flavours →" },
];

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/cakes", label: "Cakes" },
  { href: "/occasion", label: "Occasions" },
  { href: "/design", label: "Designs" },
  { href: "/flavour", label: "Flavours" },
  { href: "/custom-cakes", label: "Custom Cakes" },
  { href: "/cakes", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const navLinkClass =
  "inline-flex items-center px-3 py-2 rounded-lg text-[14px] xl:text-[15px] font-semibold text-foreground/80 hover:text-primary-dark hover:bg-rose-glow transition-colors whitespace-nowrap";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = String(formData.get("search") || "").trim();
    router.push(query ? `/cakes?search=${encodeURIComponent(query)}` : "/cakes");
    setMobileOpen(false);
  };

  return (
    <header className="relative z-40 bg-white border-b border-primary/10 shadow-[0_2px_16px_rgba(232,121,169,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-4 min-h-[80px] sm:min-h-[92px] py-2">
          {/* Logo & Brand Name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 min-w-0 hover:opacity-90 transition-opacity"
            aria-label={siteConfig.name}
          >
            <Image
              src="/logo.png"
              alt={siteConfig.name}
              width={140}
              height={70}
              priority
              className="h-12 sm:h-14 lg:h-[62px] w-auto object-contain shrink-0"
            />
            <span className="font-serif text-[13px] sm:text-base xl:text-[1.15rem] font-semibold tracking-[0.02em] bg-gradient-to-r from-[#be185d] via-[#d63384] to-[#e85595] bg-clip-text text-transparent leading-tight max-w-[175px] sm:max-w-[260px] lg:max-w-none sm:whitespace-nowrap">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop — nav + search */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 ml-auto">
            <nav className="flex items-center gap-0.5">
              <Link href="/" className={navLinkClass}>
                Home
              </Link>
              <Link href="/cakes" className={navLinkClass}>
                Cakes
              </Link>
              <NavDropdown label="Occasions" href="/occasion" items={occasionLinks} linkClass={navLinkClass} />
              <NavDropdown label="Designs" href="/design" items={designLinks} linkClass={navLinkClass} />
              <NavDropdown label="Flavours" href="/flavour" items={flavourLinks} linkClass={navLinkClass} />
              <Link href="/custom-cakes" className={navLinkClass}>
                Custom Cakes
              </Link>
              <Link href="/contact" className={navLinkClass}>
                Contact
              </Link>
            </nav>

            <form onSubmit={handleSearch} className="relative w-[160px] xl:w-[185px] h-10 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/80 pointer-events-none" />
              <input
                type="search"
                name="search"
                placeholder="Search cakes"
                className="w-full h-full pl-9 pr-3 rounded-full border border-primary/15 bg-rose-glow text-sm text-foreground placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/30"
                aria-label="Search cakes"
              />
            </form>
          </div>

          {/* Tablet / mobile — search + menu */}
          <div className="flex lg:hidden items-center gap-2 sm:gap-3 ml-auto shrink-0">
            <form onSubmit={handleSearch} className="hidden sm:flex relative w-[160px] h-10 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/80 pointer-events-none" />
              <input
                type="search"
                name="search"
                placeholder="Search cakes"
                className="w-full h-full pl-9 pr-3 rounded-full border border-primary/15 bg-rose-glow text-sm focus:outline-none focus:ring-2 focus:ring-primary/25"
                aria-label="Search cakes"
              />
            </form>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-rose-glow/60 border border-primary/15 text-primary-dark hover:bg-rose-glow active:scale-95 transition-all cursor-pointer shrink-0 touch-manipulation select-none"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6 pointer-events-none" />
              ) : (
                <Menu className="w-6 h-6 pointer-events-none" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden flex justify-end">
          <div
            className="absolute inset-0 bg-black/45 animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />

          <div className="relative z-10 w-[290px] sm:w-[320px] h-full bg-white shadow-2xl flex flex-col overflow-hidden animate-slide-in-right">
            <div className="p-4 border-b border-primary/10 flex items-center justify-between gap-2 bg-rose-glow/30">
              <div className="flex items-center gap-2.5 min-w-0">
                <Image
                  src="/logo.png"
                  alt={siteConfig.name}
                  width={76}
                  height={38}
                  className="h-9 w-auto object-contain shrink-0"
                />
                <span className="font-serif text-sm font-semibold tracking-[0.02em] bg-gradient-to-r from-[#be185d] via-[#d63384] to-[#e85595] bg-clip-text text-transparent leading-tight">
                  {siteConfig.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-muted hover:text-foreground rounded-full hover:bg-white transition-colors cursor-pointer touch-manipulation"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 pointer-events-none" />
              </button>
            </div>

            <div className="p-4 border-b border-primary/10">
              <form onSubmit={handleSearch} className="relative h-11">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                <input
                  type="search"
                  name="search"
                  placeholder="Search cakes..."
                  className="w-full h-full pl-10 pr-4 rounded-full border border-primary/15 bg-rose-glow/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/25"
                  aria-label="Search cakes"
                />
              </form>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-1">
              {mobileLinks.map((link) => (
                <Link
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 text-base font-semibold text-foreground/80 hover:text-primary-dark hover:bg-rose-glow/50 rounded-xl transition-all border border-transparent hover:border-primary/10 active:bg-rose-glow"
                >
                  <span>{link.label}</span>
                  <span className="text-muted text-xs">→</span>
                </Link>
              ))}
            </div>

            <div className="p-4 border-t border-primary/10 bg-rose-glow/20 text-center">
              <p className="text-xs font-medium text-primary-dark">{siteConfig.name}</p>
              <p className="text-[11px] text-muted mt-0.5">{siteConfig.address}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
