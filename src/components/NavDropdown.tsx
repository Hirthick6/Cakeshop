import Link from "next/link";
import { ChevronDown } from "lucide-react";

interface NavDropdownProps {
  label: string;
  href: string;
  items: { href: string; label: string }[];
  linkClass?: string;
}

export function NavDropdown({ label, href, items, linkClass = "" }: NavDropdownProps) {
  return (
    <div className="relative group">
      <Link href={href} className={`gap-1 ${linkClass}`}>
        {label}
        <ChevronDown className="w-3.5 h-3.5 opacity-45 group-hover:rotate-180 transition-transform duration-200" />
      </Link>
      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="bg-white rounded-2xl shadow-xl border border-primary/15 py-2 min-w-[220px] max-h-[70vh] overflow-y-auto">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 text-[14px] text-foreground/80 hover:text-primary-dark hover:bg-rose-glow transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
