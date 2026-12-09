import { Route, Routes } from "react-router";
import ProductList from "./routes/ProductList";
import ProductDetail from "./routes/ProductDetail";
import { NotFound } from "./routes/NotFound";
import { CartBadge } from "./features/cart/CartBadge";
import CartPage from "./routes/CartPage";
import { SearchBox } from "./components/SearchBox";
function App() {
  return (
    <>
      <header className="flex items-center justify-between gap-4 border-b p-4">
  <SearchBox />
  <CartBadge />
</header>
      <Routes>
        <Route path="/cart" element={<CartPage />} />
        <Route path="/" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;