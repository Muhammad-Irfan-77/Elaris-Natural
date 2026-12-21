"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, XCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppOrderUrl, formatPKR, STORE_CONFIG } from "@/lib/format";

function JazzCashReturnContent() {
  const params = useSearchParams();
  const { clearCart } = useStore();

  const status = params.get("status");
  const isSuccess = status === "success";
  const order = params.get("order") || "";
  const ref = params.get("ref") || "";
  const code = params.get("code") || "";
  const msg = params.get("msg") || "";
  const amount = Number(params.get("amount") || 0);

  useEffect(() => {
    if (isSuccess) {
      clearCart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess]);

  const waUrl = buildWhatsAppOrderUrl(
    isSuccess
      ? `Assalam-o-Alaikum! I paid via JazzCash for Order #${order} (Ref: ${ref}).`
      : `Assalam-o-Alaikum! My JazzCash payment for Order #${order} failed (Code: ${code}). Please assist.`
  );

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
      <div className="border-2 border-brand-gold/50 rounded-2xl p-8 bg-white shadow-lg text-center space-y-5">
        {isSuccess ? (
          <CheckCircle2 className="w-16 h-16 text-brand-green mx-auto" />
        ) : (
          <XCircle className="w-16 h-16 text-red-600 mx-auto" />
        )}

        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald">
          {isSuccess
            ? "Payment Successful!"
            : "Payment Could Not Be Completed"}
        </h1>

        <p className="text-sm text-brand-muted">
          {msg ||
            (isSuccess
              ? "Your JazzCash / Card payment has been verified."
              : "The transaction was cancelled or declined.")}
        </p>

        <div className="p-4 rounded-xl bg-brand-surface border border-brand-border text-sm text-left space-y-1.5">
          {order && (
            <p>
              <strong>Order Number:</strong>{" "}
              <span className="text-brand-emerald font-bold">#{order}</span>
            </p>
          )}
          {amount > 0 && (
            <p>
              <strong>Amount:</strong> {formatPKR(amount)}
            </p>
          )}
          {ref && (
            <p>
              <strong>Transaction Ref:</strong> {ref}
            </p>
          )}
          {code && (
            <p>
              <strong>Response Code:</strong> {code}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-xs font-bold uppercase"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Support ({STORE_CONFIG.whatsappDisplay})
          </a>
          {isSuccess ? (
            <Link
              href="/collections/all"
              className="gold-btn inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-bold uppercase"
            >
              Continue Shopping
            </Link>
          ) : (
            <Link
              href="/checkout"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-emerald text-brand-cream text-xs font-bold uppercase"
            >
              Try Again at Checkout
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function JazzCashReturnPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-xl mx-auto px-4 py-20 text-center text-sm text-brand-muted">
          Verifying payment status...
        </div>
      }
    >
      <JazzCashReturnContent />
    </Suspense>
  );
}
