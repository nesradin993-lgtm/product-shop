import type { Product } from "../../api/products";
import { useAddToCart } from "./useAddToCart";

export function AddToCartButton({ product }: { product: Product }) {
  const addToCart = useAddToCart();

  return (
    <div>
      <button
        type="button"
        className="rounded bg-blue-600 px-4 py-2 text-white"
        onClick={() =>
          addToCart.mutate({
            productId: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
          })
        }
      >
        Add to cart
      </button>



      {addToCart.isError && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          Couldn't add that item. Please try again.
        </p>
      )}
    </div>
  );
}