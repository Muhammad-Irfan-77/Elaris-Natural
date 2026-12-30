"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";
import { formatPKR, STORE_CONFIG } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    changeCartVariant,
    removeFromCart,
    cartSubtotal,
    amountToFreeShipping,
    freeShippingProgress,
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50" onClick={closeCart} />

      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-brand-border bg-brand-emerald text-brand-cream">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-brand-gold" />
            <h2 className="font-bold text-sm uppercase tracking-wider">
              Your Shopping Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="p-1 hover:text-brand-gold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 bg-brand-surface border-b border-brand-border">
          <div className="flex items-center gap-2 text-xs font-medium text-brand-ink mb-1.5">
            <Truck className="w-4 h-4 text-brand-emerald shrink-0" />
            {amountToFreeShipping === 0 ? (
              <span className="text-brand-emerald font-semibold">
                You unlocked FREE nationwide shipping!
              </span>
            ) : (
              <span>
                Add{" "}
                <strong className="text-brand-emerald">
                  {formatPKR(amountToFreeShipping)}
                </strong>{" "}
                more for Free Shipping (above Rs.{" "}
                {STORE_CONFIG.freeShippingThreshold.toLocaleString()})
              </span>
            )}
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-green transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-sm font-medium text-brand-ink mb-1">
                Your cart is empty
              </p>
              <p className="text-xs text-brand-muted mb-5">
                Explore pure Honey, Desi Ghee, Brown Sugar &amp; Gur.
              </p>
              <Link
                href="/collections/all"
                onClick={closeCart}
                className="inline-block bg-brand-emerald text-brand-cream px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            cart.map((item) => {
              const variants =
                item.availableVariants && item.availableVariants.length > 0
                  ? item.availableVariants
                  : PRODUCTS.find(
                      (p) => p.id === item.productId || p.slug === item.slug
                    )?.variants || [];

              return (
              <div
                key={item.variantId}
                className="flex gap-3 pb-4 border-b border-brand-border"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 rounded-md object-cover border border-brand-border shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.slug}?variant=${encodeURIComponent(item.variantId)}`}
                    onClick={closeCart}
                    className="text-xs font-semibold text-brand-ink hover:text-brand-emerald line-clamp-2"
                  >
                    {item.title}
                  </Link>
                  {variants.length > 1 ? (
                    <div className="mt-1.5">
                      <label className="sr-only">Change size</label>
                      <select
                        value={item.variantId}
                        onChange={(e) => {
                          const chosen = variants.find(
                            (v) => v.id === e.target.value
                          );
                          if (chosen) changeCartVariant(item.variantId, chosen);
                        }}
                        className="w-full max-w-[200px] text-[11px] font-semibold text-brand-emerald bg-brand-surface border border-brand-gold/60 rounded px-2 py-1 focus:outline-none focus:border-brand-emerald"
                      >
                        {variants.map((v) => (
                          <option
                            key={v.id}
                            value={v.id}
                            disabled={!v.inStock}
                          >
                            {v.label} — {formatPKR(v.price)}
                            {!v.inStock ? " (Out of Stock)" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <p className="text-[11px] text-brand-muted mt-0.5">
                      {item.variantLabel}
                    </p>
                  )}
                  <p className="text-sm font-bold text-brand-emerald mt-1">
                    {formatPKR(item.price)}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center border border-brand-border rounded">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="p-1.5 hover:bg-brand-surface"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="p-1.5 hover:bg-brand-surface"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.variantId)}
                      aria-label="Remove item"
                      className="text-gray-400 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-brand-border bg-brand-surface space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-brand-muted">Subtotal</span>
              <span className="font-bold text-brand-ink text-base">
                {formatPKR(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-brand-muted">
              Cash on Delivery, Bank Transfer &amp; Online Payments available at checkout.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={closeCart}
                className="text-center py-3 rounded-md border border-brand-emerald text-brand-emerald font-semibold text-xs uppercase tracking-wider hover:bg-white transition"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="text-center py-3 rounded-md bg-brand-emerald hover:bg-brand-emerald-dark text-brand-cream font-semibold text-xs uppercase tracking-wider transition"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
