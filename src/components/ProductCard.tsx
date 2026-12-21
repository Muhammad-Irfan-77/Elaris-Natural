"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { calcDiscountPercent, formatPKR } from "@/lib/format";
import type { Product, ProductVariant } from "@/types/store";

export function getVariantScaleClass(label: string): string {
  const l = label.toLowerCase();
  if (l.includes("100g")) return "scale-100";
  if (l.includes("250g")) return "scale-[1.04]";
  if (l.includes("500g") || l.includes("500ml")) return "scale-[1.08]";
  if (l.includes("1kg") || l.includes("1 litre")) return "scale-[1.13]";
  if (l.includes("2kg")) return "scale-[1.18]";
  if (l.includes("3kg") || l.includes("5kg") || l.includes("10kg"))
    return "scale-[1.24]";
  return "scale-100";
}

export function ProductCard({
  product,
  variant,
}: {
  product: Product;
  variant?: ProductVariant;
}) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWished = wishlist.includes(product.id);

  const activeVariant = variant || product.variants[0];
  const displayPrice = activeVariant?.price ?? product.price;
  const displayRegular = activeVariant?.regularPrice ?? product.regularPrice;
  const isInStock = variant
    ? product.inStock && variant.inStock
    : product.inStock;
  const cardImage = activeVariant?.image || product.images[0];
  const href = variant
    ? `/products/${product.slug}?variant=${encodeURIComponent(variant.id)}`
    : `/products/${product.slug}`;
  const discount = calcDiscountPercent(displayRegular, displayPrice);
  const sizeScaleClass = variant ? getVariantScaleClass(variant.label) : "";

  return (
    <div className="group bg-white border border-brand-border hover:border-brand-gold rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-square bg-brand-emerald-dark/5 overflow-hidden">
        <Link href={href} className="block w-full h-full">
          <img
            src={cardImage}
            alt={
              variant
                ? `${product.title} — ${variant.label}`
                : product.title
            }
            className={`w-full h-full object-cover transition-transform duration-500 ${sizeScaleClass} group-hover:scale-105`}
          />
        </Link>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {!isInStock ? (
            <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm uppercase">
              Out of Stock
            </span>
          ) : (
            <span className="bg-brand-emerald/90 text-brand-gold-light border border-brand-gold/50 text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
              In Stock
            </span>
          )}
          {discount > 0 && isInStock && (
            <span className="bg-brand-green text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
              -{discount}% OFF
            </span>
          )}
          {variant ? (
            <span className="bg-brand-gold text-brand-emerald-dark text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm">
              Size: {variant.label}
            </span>
          ) : (
            product.badge && (
              <span className="bg-brand-emerald text-brand-gold-light border border-brand-gold/60 text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                {product.badge}
              </span>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`absolute top-3 right-3 p-2 rounded-full border shadow-sm transition ${
            isWished
              ? "bg-brand-emerald text-brand-gold-light border-brand-gold"
              : "bg-white/95 text-brand-emerald border-brand-border hover:border-brand-gold"
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isWished ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold-dark">
          {product.categoryName}
          {variant ? ` • ${variant.label}` : ""}
        </span>

        <Link
          href={href}
          className="mt-1 text-sm font-bold text-brand-ink hover:text-brand-emerald line-clamp-2 min-h-[2.5rem] transition"
        >
          {product.title}
        </Link>

        <div className="flex items-center gap-1 mt-1.5">
          <div className="flex items-center text-brand-gold">
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="text-xs font-bold text-brand-ink">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-[11px] text-brand-muted">
            ({product.reviewCount} reviews)
          </span>
        </div>

        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="text-base sm:text-lg font-extrabold text-brand-emerald">
            {formatPKR(displayPrice)}
          </span>
          {displayRegular > displayPrice && (
            <span className="text-xs text-brand-muted line-through">
              {formatPKR(displayRegular)}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3.5">
          <button
            type="button"
            disabled={!isInStock}
            onClick={() => addToCart(product, activeVariant, 1)}
            className="w-full py-2.5 px-3 rounded-lg bg-brand-emerald hover:bg-brand-emerald-dark border border-brand-gold/40 hover:border-brand-gold disabled:bg-gray-300 disabled:border-gray-300 disabled:text-gray-600 text-brand-cream hover:text-brand-gold-light text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {isInStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
}
