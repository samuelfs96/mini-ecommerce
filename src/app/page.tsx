import ProductCard from "@/components/ProductCard";
import Cart from "@/components/Cart";

const products = [
  { id: 1, name: "Pneu Esportivo", price: 500 },
  { id: 2, name: "Pneu Off-Road", price: 800 },
  { id: 3, name: "Pneu Econômico", price: 300 },
];

export default function HomePage() {
  return (
    <main className="flex gap-6 p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
      <Cart />
    </main>
  );
}