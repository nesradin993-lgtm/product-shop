import { fetchJson } from "./http";

export type CartItem = {
  productId: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
};

const STORAGE_KEY = "catalog.cart.v1";
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function read(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as CartItem[];
  } catch {
    return [];
  }
}

function write(items: CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export async function getCart(): Promise<CartItem[]> {
  await delay(150);
  return read();
}

export async function addToCart(item: Omit<CartItem, "quantity">): Promise<CartItem[]> {
  await fetchJson(`https://dummyjson.com/products/${item.productId}`);
  await fetchJson("https://dummyjson.com/carts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId: 1, products: [{ id: item.productId, quantity: 1 }] }),
  });
  const items = read();
  const existing = items.find((i) => i.productId === item.productId);
  const next = existing
    ? items.map((i) => (i.productId === item.productId ? { ...i, quantity: i.quantity + 1 } : i))
    : [...items, { ...item, quantity: 1 }];
  write(next);
  return next;
}

export async function removeFromCart(productId: number): Promise<CartItem[]> {
  await delay(300);
  const next = read().filter((i) => i.productId !== productId);
  write(next);
  return next;
}