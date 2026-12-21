"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-brand-ink uppercase tracking-wide mb-6">
        My Wishlist
      </h1>

      {savedProducts.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-brand-border rounded-xl bg-brand-surface">
          <Heart className="w-10 h-10 mx-auto text-gray-300 mb-3" />
          <p className="text-sm font-medium text-brand-ink mb-2">
            No products saved in your wishlist yet.
          </p>
          <Link
            href="/collections/all"
            className="inline-block mt-2 bg-brand-emerald text-brand-cream px-5 py-2.5 rounded-md text-xs font-bold uppercase"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
