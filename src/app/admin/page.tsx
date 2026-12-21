"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Lock, LogOut, PackageCheck, PackageX, Search } from "lucide-react";
import { formatPKRCompact } from "@/lib/format";
import type { Product } from "@/types/store";

export default function OwnerAdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  const loadProducts = async () => {
    const res = await fetch("/api/admin/stock", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as { products: Product[] };
      setProducts(data.products || []);
      setAuthenticated(true);
    } else {
      setAuthenticated(false);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = (await res.json()) as { authenticated: boolean };
        if (data.authenticated) {
          await loadProducts();
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const err = (await res.json()) as { message?: string };
      setAuthError(err.message || "Incorrect owner password.");
      return;
    }
    setPassword("");
    await loadProducts();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setProducts([]);
  };

  const toggleStock = async (payload: {
    productId: string;
    wcProductId?: number;
    variantId?: string;
    wcVariationId?: number;
    inStock: boolean;
    label: string;
  }) => {
    const key = payload.variantId || payload.productId;
    setBusyKey(key);
    setStatusMessage("");
    try {
      const res = await fetch("/api/admin/stock", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        setStatusMessage("Failed to update stock status.");
        return;
      }
      const data = (await res.json()) as { products: Product[] };
      setProducts(data.products || []);
      setStatusMessage(
        `${payload.label} marked as ${
          payload.inStock ? "In Stock" : "Out of Stock"
        }.`
      );
    } finally {
      setBusyKey(null);
    }
  };

  if (checkingAuth) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center text-sm text-brand-muted">
        Checking owner session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white border-2 border-brand-gold/60 rounded-2xl p-8 shadow-lg space-y-5">
          <div className="w-12 h-12 rounded-full bg-brand-emerald text-brand-gold-light flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <div className="text-center">
            <h1 className="font-serif text-2xl font-bold text-brand-emerald">
              Owner Inventory Login
            </h1>
            <p className="text-xs text-brand-muted mt-1">
              Only the store owner can mark products or pack sizes In Stock / Out
              of Stock.
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-brand-ink mb-1">
                Owner Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter ADMIN_PASSWORD"
                className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg focus:outline-none focus:border-brand-emerald"
              />
            </div>
            {authError && (
              <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                {authError}
              </p>
            )}
            <button
              type="submit"
              className="gold-btn w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Sign In as Owner
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filtered = products.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-dark">
            Owner Only • Inventory Control
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald">
            Manage Stock (In Stock / Out of Stock)
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/collections/all"
            className="px-4 py-2 rounded-lg border border-brand-border text-xs font-semibold hover:bg-brand-surface"
          >
            View All Products
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-emerald text-brand-cream text-xs font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter products by name or category..."
            className="w-full h-10 pl-4 pr-10 text-sm bg-white border border-brand-border rounded-lg"
          />
          <Search className="w-4 h-4 text-brand-muted absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
        {statusMessage && (
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-green-light text-brand-emerald border border-brand-green/40">
            {statusMessage}
          </span>
        )}
      </div>

      <div className="space-y-4">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-brand-border rounded-xl p-4 sm:p-5 space-y-4 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-14 h-14 rounded-lg object-cover border border-brand-border shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-gold-dark">
                    {product.categoryName}
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-brand-ink truncate">
                    {product.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                disabled={busyKey === product.id}
                onClick={() =>
                  toggleStock({
                    productId: product.id,
                    wcProductId: product.wcProductId,
                    inStock: !product.inStock,
                    label: product.title,
                  })
                }
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
                  product.inStock
                    ? "bg-brand-green-light text-brand-emerald border border-brand-green/40 hover:bg-red-50 hover:text-red-700 hover:border-red-300"
                    : "bg-red-50 text-red-700 border border-red-300 hover:bg-brand-green-light hover:text-brand-emerald"
                }`}
              >
                {product.inStock ? (
                  <>
                    <PackageCheck className="w-4 h-4" />
                    In Stock (Click to Mark Out)
                  </>
                ) : (
                  <>
                    <PackageX className="w-4 h-4" />
                    Out of Stock (Click to Restock)
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2 border-t border-brand-border">
              {product.variants.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-brand-surface border border-brand-border"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-brand-ink truncate">
                      {v.label}
                    </p>
                    <p className="text-[11px] text-brand-emerald font-semibold">
                      {formatPKRCompact(v.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={busyKey === v.id}
                    onClick={() =>
                      toggleStock({
                        productId: product.id,
                        wcProductId: product.wcProductId,
                        variantId: v.id,
                        wcVariationId: v.wcVariationId,
                        inStock: !v.inStock,
                        label: `${product.title} (${v.label})`,
                      })
                    }
                    className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase shrink-0 transition ${
                      v.inStock
                        ? "bg-brand-emerald text-brand-cream hover:bg-red-600"
                        : "bg-red-600 text-white hover:bg-brand-emerald"
                    }`}
                  >
                    {v.inStock ? "In Stock" : "Out of Stock"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
