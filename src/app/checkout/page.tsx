"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Landmark,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppOrderUrl, formatPKR, STORE_CONFIG } from "@/lib/format";
import type { JazzCashChannel } from "@/lib/jazzcash";
import type { CreateOrderResult, PaymentMethodId } from "@/types/store";

interface JazzCashInitiateResponse {
  success: boolean;
  configured?: boolean;
  env?: "sandbox" | "live";
  orderNumber?: string;
  total?: number;
  gatewayUrl?: string;
  fields?: Record<string, string>;
  returnUrl?: string;
  message?: string;
}

function submitPostForm(url: string, fields: Record<string, string>) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = url;

  Object.entries(fields).forEach(([key, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = value;
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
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
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("cod");
  const [jazzCashChannel, setJazzCashChannel] =
    useState<JazzCashChannel>("hosted");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [orderResult, setOrderResult] = useState<CreateOrderResult | null>(
    null
  );
  const [jazzCashPendingSetup, setJazzCashPendingSetup] =
    useState<JazzCashInitiateResponse | null>(null);

  const discountedSubtotal = Math.max(0, cartSubtotal - discount);
  const shippingFee =
    discountedSubtotal === 0 ||
    discountedSubtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.flatShippingFee;
  const grandTotal = discountedSubtotal + shippingFee;

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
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
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    const customerPayload = {
      firstName,
      lastName,
      email: email || "customer@elarisnaturals.com",
      phone,
      address,
      city,
      postalCode,
      notes,
    };

    try {
      if (paymentMethod === "jazzcash") {
        const res = await fetch("/api/jazzcash/initiate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customer: customerPayload,
            items: cart,
            paymentMethod: "jazzcash",
            channel: jazzCashChannel,
            couponCode: discount > 0 ? couponCode : undefined,
          }),
        });
        const data = (await res.json()) as JazzCashInitiateResponse;
        if (!res.ok || !data.success) {
          setErrorMsg(
            data.message || "Failed to connect with JazzCash gateway."
          );
          return;
        }

        if (data.configured && data.gatewayUrl && data.fields) {
          submitPostForm(data.gatewayUrl, data.fields);
          return;
        }

        setJazzCashPendingSetup(data);
        clearCart();
        return;
      }

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: customerPayload,
          items: cart,
          paymentMethod,
          couponCode: discount > 0 ? couponCode : undefined,
        }),
      });

      const data = (await res.json()) as CreateOrderResult;
      if (!res.ok || !data.success) {
        setErrorMsg(data.message || "Could not place order. Please try again.");
        return;
      }

      setOrderResult(data);
      clearCart();
    } catch {
      setErrorMsg("Network error while placing order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (jazzCashPendingSetup) {
    const waUrl = buildWhatsAppOrderUrl(
      `Assalam-o-Alaikum! I placed Order #${jazzCashPendingSetup.orderNumber} (${formatPKR(jazzCashPendingSetup.total || grandTotal)}) via JazzCash/Card.`
    );
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
        <div className="border-2 border-brand-gold rounded-2xl p-8 bg-white shadow-lg space-y-4">
          <CheckCircle2 className="w-12 h-12 text-brand-emerald mx-auto" />
          <h1 className="font-serif text-2xl font-bold text-center text-brand-emerald">
            Order #{jazzCashPendingSetup.orderNumber} Created (JazzCash Setup Pending)
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
            {jazzCashPendingSetup.message}
          </p>
          <div className="p-4 rounded-xl bg-brand-surface border border-brand-border text-xs space-y-1.5 font-mono">
            <p className="font-sans font-bold text-brand-ink">
              Add these keys to your <code>.env.local</code> file to redirect
              live to JazzCash:
            </p>
            <p>JAZZCASH_ENV=sandbox (or live)</p>
            <p>JAZZCASH_MERCHANT_ID=your_merchant_id</p>
            <p>JAZZCASH_PASSWORD=your_password</p>
            <p>JAZZCASH_INTEGRITY_SALT=your_integrity_salt</p>
            <p className="pt-1 font-sans text-brand-muted">
              Register Return URL in JazzCash Portal:{" "}
              <strong className="text-brand-emerald">
                {jazzCashPendingSetup.returnUrl}
              </strong>
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-xs font-bold uppercase"
            >
              <MessageCircle className="w-4 h-4" />
              Confirm on WhatsApp
            </a>
            <Link
              href="/collections/all"
              className="gold-btn px-6 py-3 rounded-full text-xs font-bold uppercase"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderResult) {
    const waConfirmUrl = buildWhatsAppOrderUrl(
      `Assalam-o-Alaikum! I just placed Order #${orderResult.orderNumber} (${formatPKR(orderResult.total)}) on ${STORE_CONFIG.name}.`
    );

    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
        <div className="border-2 border-brand-gold/50 rounded-2xl p-8 bg-white shadow-lg text-center space-y-5">
          <CheckCircle2 className="w-14 h-14 text-brand-green mx-auto" />
          <h1 className="font-serif text-2xl font-bold text-brand-emerald">
            Thank You! Order Confirmed
          </h1>
          <p className="text-sm text-brand-muted">
            Order Number:{" "}
            <strong className="text-brand-emerald">
              #{orderResult.orderNumber}
            </strong>
          </p>
          <div className="p-4 rounded-lg bg-brand-surface border border-brand-border text-sm space-y-1.5 text-left">
            <p>
              <strong>Total Payable:</strong> {formatPKR(orderResult.total)}
            </p>
            <p>
              <strong>Payment Method:</strong>{" "}
              {orderResult.paymentMethod === "cod"
                ? "Cash on Delivery (COD)"
                : orderResult.paymentMethod === "bank_transfer"
                ? "Direct Bank Transfer / JazzCash / Easypaisa"
                : "Online Card / Wallet Gateway"}
            </p>
            <p className="text-xs text-brand-muted pt-1">
              {orderResult.message}
            </p>
          </div>

          {orderResult.paymentRedirectUrl && (
            <a
              href={orderResult.paymentRedirectUrl}
              className="gold-btn inline-block w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider"
            >
              Complete Online Payment Now
            </a>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a
              href={waConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-xs font-bold uppercase"
            >
              <MessageCircle className="w-4 h-4" />
              Confirm on WhatsApp
            </a>
            <Link
              href="/collections/all"
              className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-brand-border text-brand-ink text-xs font-bold uppercase"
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
          Add Pure Honey, Desi Ghee, Brown Sugar, or Organic Gur before checking
          out.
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
      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald uppercase tracking-wide mb-6">
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-7 space-y-6">
          <div className="border border-brand-border rounded-2xl p-6 bg-white space-y-4 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-emerald">
              1. Delivery Details (Pakistan)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  First Name
                </label>
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  Last Name *
                </label>
                <input
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Full / Last name"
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
                placeholder="Delivery instructions..."
                className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg"
              />
            </div>
          </div>

          <div className="border border-brand-border rounded-2xl p-6 bg-white space-y-3 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-emerald mb-2">
              2. Payment Method
            </h2>

            <label
              className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                paymentMethod === "cod"
                  ? "border-brand-gold bg-brand-surface"
                  : "border-brand-border"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
                className="mt-1"
              />
              <Banknote className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-brand-ink">
                  Cash on Delivery (COD)
                </p>
                <p className="text-xs text-brand-muted">
                  Pay cash when your parcel arrives at your doorstep (2–4 days).
                </p>
              </div>
            </label>

            <div
              className={`p-4 rounded-xl border transition ${
                paymentMethod === "jazzcash"
                  ? "border-brand-gold bg-brand-surface"
                  : "border-brand-border"
              }`}
            >
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "jazzcash"}
                  onChange={() => setPaymentMethod("jazzcash")}
                  className="mt-1"
                />
                <CreditCard className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-brand-ink">
                      JazzCash — Visa / Mastercard &amp; Mobile Wallet
                    </p>
                    <span className="px-2 py-0.5 rounded-full bg-brand-emerald text-brand-gold-light text-[10px] font-bold">
                      VISA • MASTERCARD • JAZZCASH
                    </span>
                  </div>
                  <p className="text-xs text-brand-muted mt-0.5">
                    Pay directly using any Visa / Mastercard debit/credit card
                    or your JazzCash Mobile Account via encrypted gateway.
                  </p>
                </div>
              </label>

              {paymentMethod === "jazzcash" && (
                <div className="mt-3 pl-7 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      {
                        id: "hosted",
                        label: "All Channels (Card + Wallet)",
                        icon: CreditCard,
                      },
                      {
                        id: "card",
                        label: "Visa / Mastercard Card",
                        icon: CreditCard,
                      },
                      {
                        id: "mwallet",
                        label: "JazzCash Mobile Account",
                        icon: Smartphone,
                      },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setJazzCashChannel(opt.id)}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition ${
                        jazzCashChannel === opt.id
                          ? "bg-brand-emerald text-brand-gold-light border-brand-gold"
                          : "bg-white text-brand-ink border-brand-border hover:border-brand-emerald"
                      }`}
                    >
                      <opt.icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <label
              className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                paymentMethod === "bank_transfer"
                  ? "border-brand-gold bg-brand-surface"
                  : "border-brand-border"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === "bank_transfer"}
                onChange={() => setPaymentMethod("bank_transfer")}
                className="mt-1"
              />
              <Landmark className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-brand-ink">
                  Direct Bank Transfer / Easypaisa
                </p>
                <p className="text-xs text-brand-muted">
                  IBAN / account details shared on confirmation for fast
                  dispatch.
                </p>
              </div>
            </label>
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

            {errorMsg && (
              <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="gold-btn w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider transition disabled:opacity-60"
            >
              {submitting
                ? "Processing..."
                : paymentMethod === "jazzcash"
                ? "Pay Securely with JazzCash / Card"
                : "Complete Order"}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-brand-muted">
              <ShieldCheck className="w-4 h-4 text-brand-emerald" />
              100% Purity Guarantee • 7-Day Easy Return
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
