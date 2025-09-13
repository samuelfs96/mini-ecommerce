"use client";

import { useCartStore } from "@/store/cartStore";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
};

export default function ProductCard({ id, name, price }: ProductCardProps) {
  const {addItem} = useCartStore();

  return (
    <div className="border rounded-2xl shadow p-4 flex flex-col gap-2">
      <h2 className="font-bold text-lg">{name}</h2>
      <p className="text-gray-600">R$ {price}</p>
      <button
        className="bg-blue-600 text-white rounded-xl py-1 px-3 hover:bg-blue-700"
        onClick={() => addItem({ id, name, price })}
      >
        Adicionar ao carrinho
      </button>
    </div>
  );
}