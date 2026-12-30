"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";
import { formatPKR, STORE_CONFIG } from "@/lib/format";

export default function CartPage() {
  const {
    cart,
    updateQuantity,
    changeCartVariant,
    removeFromCart,
    cartSubtotal,
    amountToFreeShipping,
    freeShippingProgress,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    valid: boolean;
    discount: number;
    message: string;
  } | null>(null);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: couponInput, subtotal: cartSubtotal }),
    });
    const data = (await res.json()) as {
      valid: boolean;
      discount: number;
      message: string;
    };
    setCouponFeedback(data);
  };

  const discount = couponFeedback?.valid ? couponFeedback.discount : 0;
  const finalSubtotal = Math.max(0, cartSubtotal - discount);
  const shippingFee =
    finalSubtotal === 0 || finalSubtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.flatShippingFee;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <nav className="text-xs text-brand-muted mb-4 flex items-center gap-2">
        <Link href="/" className="hover:text-brand-emerald">
          Home
        </Link>
        <span>/</span>
        <span className="text-brand-ink font-medium">Your Cart</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-bold text-brand-ink uppercase tracking-wide mb-6">
        Your Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-brand-border rounded-xl bg-brand-surface">
          <ShoppingBag className="w-12 h-12 mx-auto text-gray-300 mb-3" />
          <p className="text-base font-semibold text-brand-ink mb-2">
            Your cart is currently empty.
          </p>
          <p className="text-xs text-brand-muted mb-6">
            Add pure Karak Sidr Honey, Desi Ghee, Brown Sugar, or Organic Gur to get started.
          </p>
          <Link
            href="/collections/all"
            className="inline-block bg-brand-emerald text-brand-cream px-6 py-3 rounded-md text-xs font-bold uppercase tracking-wider"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            <div className="p-4 rounded-lg bg-brand-surface border border-brand-border">
              <div className="flex items-center gap-2 text-xs font-medium mb-2">
                <Truck className="w-4 h-4 text-brand-emerald" />
                {amountToFreeShipping === 0 ? (
                  <span className="text-brand-emerald font-semibold">
                    Congratulations! You qualify for FREE Shipping.
                  </span>
                ) : (
                  <span>
                    Only{" "}
                    <strong className="text-brand-emerald">
                      {formatPKR(amountToFreeShipping)}
                    </strong>{" "}
                    away from Free Shipping
                  </span>
                )}
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-green transition-all"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            <div className="border border-brand-border rounded-lg divide-y divide-brand-border bg-white">
              {cart.map((item) => {
                const variants =
                  item.availableVariants && item.availableVariants.length > 0
                    ? item.availableVariants
                    : PRODUCTS.find(
                        (p) => p.id === item.productId || p.slug === item.slug
                      )?.variants || [];

                return (
                <div
                  key={item.variantId}
                  className="p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 rounded-md object-cover border border-brand-border shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}?variant=${encodeURIComponent(item.variantId)}`}
                      className="text-sm font-bold text-brand-ink hover:text-brand-emerald"
                    >
                      {item.title}
                    </Link>
                    {variants.length > 1 ? (
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-brand-muted uppercase">
                          Size:
                        </span>
                        <select
                          value={item.variantId}
                          onChange={(e) => {
                            const chosen = variants.find(
                              (v) => v.id === e.target.value
                            );
                            if (chosen) changeCartVariant(item.variantId, chosen);
                          }}
                          className="text-xs font-semibold text-brand-emerald bg-brand-surface border border-brand-gold/60 rounded px-2.5 py-1 focus:outline-none focus:border-brand-emerald"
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
                      <p className="text-xs text-brand-muted mt-0.5">
                        {item.variantLabel}
                      </p>
                    )}
                    <p className="text-sm font-semibold text-brand-emerald mt-1">
                      {formatPKR(item.price)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="inline-flex items-center border border-brand-border rounded">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity - 1)
                        }
                        className="p-2 hover:bg-brand-surface"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity + 1)
                        }
                        className="p-2 hover:bg-brand-surface"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-brand-ink w-24 text-right">
                      {formatPKR(item.price * item.quantity)}
                    </p>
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
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="border border-brand-border rounded-lg p-5 bg-brand-surface space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-brand-ink border-b border-brand-border pb-3">
                Order Summary
              </h2>

              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label className="block text-xs font-medium text-brand-muted">
                  Coupon Code (Try: ELARIS10)
                </label>
                <div className="flex gap-2">
                  <input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-3 py-2 text-xs border border-brand-border rounded bg-white"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-brand-ink text-white text-xs font-semibold uppercase"
                  >
                    Apply
                  </button>
                </div>
                {couponFeedback && (
                  <p
                    className={`text-xs ${
                      couponFeedback.valid ? "text-brand-emerald" : "text-red-600"
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
              </form>

              <div className="space-y-2 text-sm border-t border-brand-border pt-3">
                <div className="flex justify-between">
                  <span className="text-brand-muted">Subtotal</span>
                  <span className="font-semibold">{formatPKR(cartSubtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-brand-emerald">
                    <span>Discount</span>
                    <span>-{formatPKR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-brand-muted">Shipping</span>
                  <span className="font-semibold">
                    {shippingFee === 0 ? "FREE" : formatPKR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold border-t border-brand-border pt-2">
                  <span>Total</span>
                  <span className="text-brand-emerald">
                    {formatPKR(finalSubtotal + shippingFee)}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  href="/checkout"
                  className="block w-full text-center py-3.5 rounded-md bg-brand-emerald hover:bg-brand-emerald-dark text-brand-cream font-bold text-xs uppercase tracking-wider transition"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/collections/all"
                  className="block w-full text-center py-3 rounded-md border border-brand-border bg-white text-brand-ink font-semibold text-xs uppercase tracking-wider hover:bg-brand-surface transition"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
