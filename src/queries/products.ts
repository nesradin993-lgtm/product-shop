import { queryOptions } from "@tanstack/react-query";
import { fetchProduct, fetchProductPage, searchProducts } from "../api/products";

export const productKeys = {
  all: ["products"] as const,
  pages: () => [...productKeys.all, "page"] as const,
  page: (page: number) => [...productKeys.pages(), page] as const,
  search: (query: string) => [...productKeys.all, "search", query] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (id: number) => [...productKeys.details(), id] as const,
};

export const productPageQuery = (page: number) =>
  queryOptions({
    queryKey: productKeys.page(page),
    queryFn: () => fetchProductPage(page),
    staleTime: 5 * 60 * 1000,
  });

export const productQuery = (id: number) =>
  queryOptions({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProduct(id),
    staleTime: 5 * 60 * 1000,
  });

export const productSearchQuery = (query: string) =>
  queryOptions({
    queryKey: productKeys.search(query),
    queryFn: () => searchProducts(query),
    enabled: query.trim().length >= 2,
  });