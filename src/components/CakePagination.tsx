import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_SIZE = 24;

export { PAGE_SIZE };

interface CakePaginationProps {
  currentPage: number;
  totalItems: number;
  params: Record<string, string | undefined>;
}

function pageUrl(params: Record<string, string | undefined>, page: number) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && key !== "page") search.set(key, value);
  }
  if (page > 1) search.set("page", String(page));
  const query = search.toString();
  return query ? `/cakes?${query}` : "/cakes";
}

export default function CakePagination({
  currentPage,
  totalItems,
  params,
}: CakePaginationProps) {
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  if (totalPages <= 1) return null;

  const start = (currentPage - 1) * PAGE_SIZE + 1;
  const end = Math.min(currentPage * PAGE_SIZE, totalItems);

  return (
    <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted">
        Showing {start}–{end} of {totalItems} cakes
      </p>
      <div className="flex items-center gap-2">
        {currentPage > 1 ? (
          <Link
            href={pageUrl(params, currentPage - 1)}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-primary/20 text-primary font-semibold hover:bg-primary/5 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-gray-200 text-gray-400 cursor-not-allowed">
            <ChevronLeft className="w-4 h-4" />
            Previous
          </span>
        )}
        <span className="px-3 text-sm font-medium text-muted">
          Page {currentPage} of {totalPages}
        </span>
        {currentPage < totalPages ? (
          <Link
            href={pageUrl(params, currentPage + 1)}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-primary/20 text-primary font-semibold hover:bg-primary/5 transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-gray-200 text-gray-400 cursor-not-allowed">
            Next
            <ChevronRight className="w-4 h-4" />
          </span>
        )}
      </div>
    </div>
  );
}
