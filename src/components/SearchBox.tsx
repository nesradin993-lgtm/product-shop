import { useDeferredValue, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { productSearchQuery } from "../queries/products";

export function SearchBox() {
  const [text, setText] = useState("");
  const deferredText = useDeferredValue(text);
  const { data, isFetching, isError } = useQuery(productSearchQuery(deferredText));
  const active = deferredText.trim().length >= 2;

  return (
    <div className="relative w-full max-w-xs">
      <label htmlFor="search" className="sr-only">Search products</label>
      <input
        id="search"
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search…"
        className="w-full rounded border px-3 py-1"
      />

      {active && (
        <div className="absolute left-0 right-0 z-10 mt-1 rounded border bg-white p-2 shadow">
          {isFetching && <p className="text-xs text-zinc-500">Searching…</p>}
          {isError && <p role="alert" className="text-sm text-red-600">Search failed.</p>}
          {data && data.products.length === 0 && <p className="text-sm">No results.</p>}
          {data && data.products.length > 0 && (
            <ul>
              {data.products.slice(0, 5).map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/products/${product.id}`}
                    onClick={() => setText("")}
                    className="block py-1 hover:underline"
                  >
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}