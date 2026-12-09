import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { ProductCard } from "../components/ProductCard";
import { PAGE_SIZE } from "../api/products";
import { productPageQuery } from "../queries/products";
import { ProductGridSkeleton } from "../components/ProductGridSkeleton";

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(0, Number(searchParams.get("page")) || 0);

  const { data, isPending, isError, error, isPlaceholderData } = useQuery({
    ...productPageQuery(page),
    placeholderData: keepPreviousData,
  });

  if (isPending) return <ProductGridSkeleton />;
  if (isError) return <p role="alert">Couldn't load products: {error.message}</p>;

  const lastPage = Math.ceil(data.total / PAGE_SIZE) - 1;

  return (
    <section className="p-4">
      <title>Products · Product Shop</title>
      <h1 className="mb-4 text-3xl font-bold text-blue-600">Products</h1>

      <ul className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${isPlaceholderData ? "opacity-60" : ""}`}>
        {data.products.map((product) => (
  <ProductCard key={product.id} product={product} />
))}
      </ul>

      <nav aria-label="Pagination" className="mt-6 flex items-center justify-between">
        <button type="button" disabled={page === 0}
          onClick={() => setSearchParams({ page: String(page - 1) })}
          className="rounded border px-3 py-1 disabled:opacity-40">
          Previous
        </button>
        <span>Page {page + 1} of {lastPage + 1}</span>
        <button type="button" disabled={isPlaceholderData || page >= lastPage}
          onClick={() => setSearchParams({ page: String(page + 1) })}
          className="rounded border px-3 py-1 disabled:opacity-40">
          Next
        </button>
      </nav>
    </section>
  );
}