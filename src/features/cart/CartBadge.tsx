import { Link } from "react-router";
import { useCart } from "./useCart";

export function CartBadge() {
  const { data } = useCart();

  return (
    <Link to="/cart" className="rounded border px-3 py-1">
      Cart
      <span aria-live="polite" className="ml-2 font-bold">
        {data?.count ?? 0}
      </span>
    </Link>
  );
}