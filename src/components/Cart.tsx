"use client";

import { useCartStore } from "@/store/cartStore";

export default function Cart() {
  const { items, removeItem } = useCartStore();

  return (
    <div className="p-4 border rounded-2xl shadow w-64">
      <h2 className="font-bold text-lg mb-2">Carrinho</h2>
      {items.length === 0 && <p>Seu carrinho está vazio</p>}
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between items-center">
            <span>
              {item.name} ({item.quantity})
            </span>
            <button
              className="text-red-600 text-sm"
              onClick={() => removeItem(item.id)}
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}