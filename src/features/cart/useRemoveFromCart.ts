import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeFromCart } from "../../api/cart";
import { cartQuery } from "./useCart";

export function useRemoveFromCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeFromCart,
    onSuccess: (nextCart) => {
      queryClient.setQueryData(cartQuery.queryKey, nextCart);
      queryClient.invalidateQueries({ queryKey: cartQuery.queryKey });
    },
  });
}