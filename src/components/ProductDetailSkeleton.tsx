export function ProductDetailSkeleton() {
  return (
    <div className="grid gap-8 p-4 md:grid-cols-2" aria-label="Loading product">
      <div className="h-80 animate-pulse rounded-xl bg-zinc-200" />
      <div className="h-40 animate-pulse rounded-xl bg-zinc-200" />
    </div>
  );
}