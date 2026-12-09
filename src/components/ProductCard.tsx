
import { useQueryClient } from "@tanstack/react-query";

import { Link } from "react-router";
import type { Product } from "../api/products";
import { productQuery } from "../queries/products";

export function ProductCard({ product }: { product: Product }) {
  const queryClient = useQueryClient();
  const prefetch = () => {

  queryClient.prefetchQuery(productQuery(product.id));
};

  return (
    <li className="rounded-xl border border-zinc-300 p-4">
      <Link to={`/products/${product.id}`} onMouseEnter={prefetch} onFocus={prefetch} className="block">
        <img src={product.thumbnail} alt="" className="aspect-square w-full object-cover" />
        <span className="mt-2 block font-semibold">{product.title}</span>
      </Link>
      <p>${product.price}</p>
    </li>
  );
}