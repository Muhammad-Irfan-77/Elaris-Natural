"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { formatPKRCompact } from "@/lib/format";
import type { Category, Product } from "@/types/store";

export function CollectionBrowser({
  title,
  description,
  activeSlug,
  categories,
  initialProducts,
}: {
  title: string;
  description: string;
  activeSlug: string;
  categories: Category[];
  initialProducts: Product[];
}) {
  const maxCatalogPrice = useMemo(() => {
    const prices = initialProducts.map((p) => p.price);
    return Math.max(13000, ...(prices.length ? prices : [13000]));
  }, [initialProducts]);

  const [stockFilter, setStockFilter] = useState<"all" | "instock" | "outofstock">("all");
  const [maxPrice, setMaxPrice] = useState(maxCatalogPrice);
  const [sortBy, setSortBy] = useState("featured");

  const inStockCount = useMemo(
    () => initialProducts.filter((p) => p.inStock).length,
    [initialProducts]
  );
  const outOfStockCount = initialProducts.length - inStockCount;

  const filtered = useMemo(() => {
    let list = initialProducts.filter((p) => p.price <= maxPrice);
    if (stockFilter === "instock") {
      list = list.filter((p) => p.inStock);
    } else if (stockFilter === "outofstock") {
      list = list.filter((p) => !p.inStock);
    }
    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [initialProducts, stockFilter, maxPrice, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <nav className="text-xs text-brand-muted mb-4 flex items-center gap-2">
        <Link href="/" className="hover:text-brand-emerald">
          Home
        </Link>
        <span>/</span>
        <span className="text-brand-ink font-medium">{title}</span>
      </nav>

      <div className="mb-8 border-b border-brand-border pb-5">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald uppercase tracking-wide">
          {title}
        </h1>
        <p className="text-sm text-brand-muted mt-1 max-w-2xl">{description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="border border-brand-border rounded-xl p-4 bg-white">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-ink mb-3 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-brand-emerald" />
              Categories
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/collections/all"
                  className={`block py-1 ${
                    activeSlug === "all" || activeSlug === "all-products"
                      ? "font-bold text-brand-emerald"
                      : "text-brand-ink hover:text-brand-emerald"
                  }`}
                >
                  All Products
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/collections/${cat.slug}`}
                    className={`flex items-center justify-between py-1 ${
                      activeSlug === cat.slug
                        ? "font-bold text-brand-emerald"
                        : "text-brand-ink hover:text-brand-emerald"
                    }`}
                  >
                    <span>{cat.name}</span>
                    {typeof cat.productCount === "number" && (
                      <span className="text-xs text-brand-muted">
                        ({cat.productCount})
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-brand-border rounded-xl p-4 bg-white space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-ink">
              Availability (Stock Status)
            </h2>
            <div className="space-y-2 text-sm">
              <label className="flex items-center justify-between gap-2 cursor-pointer">
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="stockFilter"
                    checked={stockFilter === "all"}
                    onChange={() => setStockFilter("all")}
                    className="accent-brand-emerald"
                  />
                  <span>All Products</span>
                </span>
                <span className="text-xs text-brand-muted">
                  ({initialProducts.length})
                </span>
              </label>
              <label className="flex items-center justify-between gap-2 cursor-pointer">
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="stockFilter"
                    checked={stockFilter === "instock"}
                    onChange={() => setStockFilter("instock")}
                    className="accent-brand-emerald"
                  />
                  <span>In Stock</span>
                </span>
                <span className="text-xs text-brand-emerald font-semibold">
                  ({inStockCount})
                </span>
              </label>
              <label className="flex items-center justify-between gap-2 cursor-pointer">
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="stockFilter"
                    checked={stockFilter === "outofstock"}
                    onChange={() => setStockFilter("outofstock")}
                    className="accent-brand-emerald"
                  />
                  <span>Out of Stock</span>
                </span>
                <span className="text-xs text-red-600 font-semibold">
                  ({outOfStockCount})
                </span>
              </label>
            </div>

            <div className="pt-3 border-t border-brand-border">
              <div className="flex items-center justify-between text-xs font-bold uppercase text-brand-ink mb-2">
                <span>Max Price</span>
                <span className="text-brand-emerald">
                  {formatPKRCompact(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={250}
                max={maxCatalogPrice}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-brand-emerald cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-brand-muted mt-1">
                <span>Rs.250</span>
                <span>{formatPKRCompact(maxCatalogPrice)}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-brand-border">
            <p className="text-xs text-brand-muted">
              Showing <strong className="text-brand-ink">{filtered.length}</strong>{" "}
              products
            </p>
            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="text-xs font-medium text-brand-muted"
              >
                Sort by:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs border border-brand-border rounded-md px-3 py-2 bg-white focus:outline-none focus:border-brand-emerald"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-brand-border rounded-lg">
              <p className="text-sm font-medium text-brand-ink mb-2">
                No products match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStockFilter("all");
                  setMaxPrice(maxCatalogPrice);
                }}
                className="text-xs font-semibold text-brand-emerald underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
