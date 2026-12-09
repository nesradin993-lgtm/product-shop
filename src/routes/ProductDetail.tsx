import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { HttpError } from "../api/http";
import { productQuery } from "../queries/products";
import { ProductDetailSkeleton } from "../components/ProductDetailSkeleton";
import { NotFound } from "./NotFound";
import { AddToCartButton } from "../features/cart/AddToCartButton";

export default function ProductDetail() {
  const { id } = useParams();
  const productId = Number(id);
  const validId = Number.isInteger(productId) && productId > 0;

  const { data: product, isPending, isError, error } = useQuery({
    ...productQuery(productId),
    enabled: validId,
  });

  if (!validId) return <NotFound />;
  if (isPending) return <ProductDetailSkeleton />;
  if (isError) {
    return error instanceof HttpError && error.status === 404
      ? <NotFound />
      : <p role="alert">Couldn't load this product: {error.message}</p>;
  }

  return (
    <article className="grid gap-8 p-4 md:grid-cols-2">
      <title>{`${product.title} · Product Shop`}</title>
      <img src={product.images[0] ?? product.thumbnail} alt={product.title} className="rounded-xl" />
      <div>
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="mt-2 text-zinc-600">{product.description}</p>
        <p className="mt-4 text-2xl">${product.price}</p>
        <p className="text-sm text-zinc-500">
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          <div className="mt-6"><AddToCartButton product={product} /></div>
        </p>
      </div>
    </article>
  );
}