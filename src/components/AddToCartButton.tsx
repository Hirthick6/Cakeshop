"use client";

import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

interface AddToCartButtonProps {
  item: {
    id: string;
    name: string;
    slug: string;
    price: string;
    image_url: string;
    type: "cake";
  };
  className?: string;
  label?: string;
}

export default function AddToCartButton({ item, className = "", label = "Add to Cart" }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(item)}
      className={`inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary text-white font-semibold rounded-full hover:brightness-110 active:scale-95 transition-all duration-300 cursor-pointer shadow-md ${className}`}
    >
      <ShoppingCart className="w-5 h-5" />
      {label}
    </button>
  );
}
