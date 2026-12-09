import { PAGE_SIZE } from "../api/products";

export function ProductGridSkeleton() {
  return (
    <ul className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading products">
      {Array.from({ length: PAGE_SIZE }).map((_, index) => (
        <li key={index} className="h-40 animate-pulse rounded-xl bg-zinc-200" />
      ))}
    </ul>
  );
}