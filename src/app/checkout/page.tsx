"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  buildFormattedWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatPKR,
  STORE_CONFIG,
} from "@/lib/format";

interface CompletedWhatsAppOrder {
  orderRef: string;
  total: number;
  message: string;
  whatsappUrl: string;
}

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart } = useStore();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [notes, setNotes] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [completedOrder, setCompletedOrder] =
    useState<CompletedWhatsAppOrder | null>(null);
  const [copied, setCopied] = useState(false);

  const discountedSubtotal = Math.max(0, cartSubtotal - discount);
  const shippingFee =
    discountedSubtotal === 0 ||
    discountedSubtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.flatShippingFee;
  const grandTotal = discountedSubtotal + shippingFee;

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    try {
      const res = await fetch("/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode, subtotal: cartSubtotal }),
      });
      const data = (await res.json()) as {
        valid: boolean;
        discount: number;
        message: string;
      };
      setDiscount(data.valid ? data.discount : 0);
      setCouponMsg(data.message);
    } catch {
      setCouponMsg("Could not check coupon right now.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim() || "Customer";
    const orderRef = `ELR-${Math.floor(100000 + Math.random() * 900000)}`;

    const message = buildFormattedWhatsAppOrderMessage({
      orderRef,
      items: cart,
      subtotal: cartSubtotal,
      discount,
      couponCode: discount > 0 ? couponCode : undefined,
      shippingFee,
      grandTotal,
      customer: {
        fullName,
        phone: phone.trim(),
        city: city.trim(),
        address: address.trim(),
        postalCode: postalCode.trim() || undefined,
        email: email.trim() || undefined,
        notes: notes.trim() || undefined,
      },
    });

    const whatsappUrl = buildWhatsAppOrderUrl(message);

    setCompletedOrder({
      orderRef,
      total: grandTotal,
      message,
      whatsappUrl,
    });
    clearCart();

    // Open WhatsApp immediately with the formatted order template
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    if (!completedOrder) return;
    try {
      await navigator.clipboard.writeText(completedOrder.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  if (completedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="border-2 border-brand-gold/60 rounded-2xl p-6 sm:p-8 bg-white shadow-xl space-y-5">
          <div className="text-center space-y-2">
            <CheckCircle2 className="w-14 h-14 text-[#25D366] mx-auto" />
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald">
              Order Ready on WhatsApp!
            </h1>
            <p className="text-sm text-brand-muted">
              Order Reference:{" "}
              <strong className="text-brand-emerald">
                #{completedOrder.orderRef}
              </strong>{" "}
              • Total:{" "}
              <strong className="text-brand-emerald">
                {formatPKR(completedOrder.total)}
              </strong>
            </p>
            <p className="text-xs text-brand-muted">
              Please tap <strong>Send</strong> inside WhatsApp to confirm your
              order with our team ({STORE_CONFIG.whatsappDisplay}).
            </p>
          </div>

          {/* Order Message Preview */}
          <div className="rounded-xl bg-brand-surface border border-brand-border p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-emerald">
                WhatsApp Order Message
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-emerald hover:text-brand-gold-dark transition"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-brand-green" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Message
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs text-brand-ink leading-relaxed max-h-64 overflow-y-auto">
              {completedOrder.message}
            </pre>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
            <a
              href={completedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-white text-xs font-bold uppercase tracking-wider shadow-md transition"
            >
              <MessageCircle className="w-4 h-4" />
              Open WhatsApp Again
            </a>
            <Link
              href="/collections/all"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-brand-border text-brand-ink hover:bg-brand-surface text-xs font-bold uppercase tracking-wider transition"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold text-brand-emerald">
          Your cart is empty
        </h1>
        <p className="text-sm text-brand-muted">
          Add Pure Honey, Desi Ghee, Dry Fruits, Dates, or Organic Foods before
          ordering on WhatsApp.
        </p>
        <Link
          href="/collections/all"
          className="gold-btn inline-block px-6 py-3 rounded-full text-xs font-bold uppercase"
        >
          Shop Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald uppercase tracking-wide">
          WhatsApp Order Checkout
        </h1>
        <p className="text-xs sm:text-sm text-brand-muted mt-1">
          Enter your delivery details below — your complete order will open
          directly in WhatsApp for instant confirmation.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-7 space-y-6">
          <div className="border border-brand-border rounded-2xl p-6 bg-white space-y-4 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-emerald">
              Delivery Details (Pakistan)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  First Name *
                </label>
                <input
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  Last Name
                </label>
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-brand-muted mb-1">
                Complete Delivery Address *
              </label>
              <input
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House #, Street, Sector / Block, Landmark"
                className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  City *
                </label>
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Lahore, Karachi, Islamabad..."
                  className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  Postal Code (Optional)
                </label>
                <input
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="54000"
                  className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-brand-muted mb-1">
                Order Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any delivery timing or gift instructions..."
                className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
              />
            </div>
          </div>

          <div className="border border-brand-gold/40 rounded-2xl p-5 bg-brand-surface flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-brand-emerald">
                Direct WhatsApp Confirmation
              </p>
              <p className="text-xs text-brand-muted mt-0.5 leading-relaxed">
                No advance card payment required online. Clicking{" "}
                <strong>Send Order on WhatsApp</strong> prepares your formatted
                order receipt and sends it directly to{" "}
                <strong>{STORE_CONFIG.whatsappDisplay}</strong> for fast
                dispatch across Pakistan.
              </p>
            </div>
          </div>
        </div>

        {/* Right Summary */}
        <div className="lg:col-span-5">
          <div className="border-2 border-brand-gold/40 rounded-2xl p-6 bg-brand-surface space-y-4 sticky top-28 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-emerald border-b border-brand-border pb-3">
              Order Summary ({cart.length} items)
            </h2>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.variantId} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-14 rounded-lg object-cover border border-brand-border"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-brand-ink truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-brand-muted">
                      {item.variantLabel} &times; {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-brand-emerald">
                    {formatPKR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-brand-border space-y-2">
              <div className="flex gap-2">
                <input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Coupon code (ELARIS10)"
                  className="flex-1 px-3 py-2 text-xs border border-brand-border rounded-lg bg-white"
                />
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="px-4 py-2 rounded-lg bg-brand-emerald text-brand-cream text-xs font-semibold uppercase"
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p className="text-xs text-brand-emerald font-medium">
                  {couponMsg}
                </p>
              )}
            </div>

            <div className="space-y-2 text-sm border-t border-brand-border pt-3">
              <div className="flex justify-between">
                <span className="text-brand-muted">Subtotal</span>
                <span>{formatPKR(cartSubtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-brand-emerald">
                  <span>Coupon Discount</span>
                  <span>-{formatPKR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-brand-muted">Shipping</span>
                <span>
                  {shippingFee === 0 ? "FREE" : formatPKR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold border-t border-brand-border pt-2">
                <span>Total</span>
                <span className="text-brand-emerald">
                  {formatPKR(grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition"
            >
              <MessageCircle className="w-4 h-4" />
              Send Order on WhatsApp
            </button>

            <div className="flex items-center justify-center gap-4 text-[11px] text-brand-muted">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                100% Pure
              </span>
              <span className="inline-flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-brand-emerald" />
                2–4 Days Delivery
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
