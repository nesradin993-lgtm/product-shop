import { Link } from "react-router";
import { useCart } from "../features/cart/useCart";
import { useRemoveFromCart } from "../features/cart/useRemoveFromCart";

export default function CartPage() {
  const { data, isPending, isError } = useCart();
  const remove = useRemoveFromCart();

  if (isPending) return <p className="p-4">Loading cart…</p>;
  if (isError) return <p role="alert" className="p-4">Couldn't load the cart.</p>;

  if (data.items.length === 0) {
    return (
      <section className="p-4">
        <h1 className="text-2xl font-bold">Your cart</h1>
        <p className="mt-2">Your cart is empty.</p>
        <Link to="/" className="text-blue-600 underline">Back to products</Link>
      </section>
    );
  }

  return (
    <section className="p-4">
      <h1 className="text-2xl font-bold">Your cart</h1>
      <ul className="mt-4 space-y-3">
        {data.items.map((item) => (
          <li key={item.productId} className="flex items-center gap-4 rounded-xl border p-3">
            <img src={item.thumbnail} alt="" className="h-16 w-16 object-cover" />
            <div className="flex-1">
              <p className="font-semibold">{item.title}</p>
              <p>${item.price} × {item.quantity}</p>
            </div>
            <button
              type="button"
              onClick={() => remove.mutate(item.productId)}
              disabled={remove.isPending}
              className="rounded border px-3 py-1 disabled:opacity-40"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xl font-bold">Total: ${data.total.toFixed(2)}</p>
    </section>
  );
}