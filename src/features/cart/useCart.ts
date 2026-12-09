import { queryOptions, useQuery } from "@tanstack/react-query";
import { getCart, type CartItem } from "../../api/cart";

export const cartQuery = queryOptions({
  queryKey: ["cart"],
  queryFn: getCart,
  staleTime: Infinity,
});

function summarise(items: CartItem[]) {
  return {
    items,
    count: items.reduce((n, item) => n + item.quantity, 0),
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  };
}

export function useCart() {
  return useQuery({ ...cartQuery, select: summarise });
}