import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-y-1 gap-x-1.5 sm:gap-x-2.5 text-xs sm:text-sm font-medium text-white/90 drop-shadow-sm"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap"
      >
        <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={2} />
        <span>Home</span>
      </Link>

      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-1.5 sm:gap-2.5">
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/60 shrink-0" strokeWidth={2.5} />
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-white font-bold truncate max-w-[140px] sm:max-w-none" title={item.label}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
