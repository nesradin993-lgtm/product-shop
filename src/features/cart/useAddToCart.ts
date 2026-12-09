import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToCart, type CartItem } from "../../api/cart";
import { cartQuery } from "./useCart";

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToCart,
    onMutate: async (item) => {
      await queryClient.cancelQueries({ queryKey: cartQuery.queryKey });
      const previous = queryClient.getQueryData(cartQuery.queryKey) ?? [];
      queryClient.setQueryData(cartQuery.queryKey, (old: CartItem[] = []) => {
        const existing = old.find((i) => i.productId === item.productId);
        return existing
          ? old.map((i) => (i.productId === item.productId ? { ...i, quantity: i.quantity + 1 } : i))
          : [...old, { ...item, quantity: 1 }];
      });
      return { previous };
    },
    onError: (_error, _item, context) => {
      if (context) queryClient.setQueryData(cartQuery.queryKey, context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: cartQuery.queryKey });
    },
  });
}