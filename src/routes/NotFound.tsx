import { Link } from "react-router";

export function NotFound() {
  return (
    <section className="p-4">
      <h1 className="text-2xl font-bold">404: Not found</h1>
      <Link to="/" className="text-blue-600 underline">Back to products</Link>
    </section>
  );
}