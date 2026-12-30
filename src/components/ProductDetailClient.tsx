"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Film,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { AppleProductScrollStory } from "@/components/AppleProductScrollStory";
import { getVariantScaleClass, ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import {
  buildSingleProductWhatsAppMessage,
  buildWhatsAppOrderUrl,
  calcDiscountPercent,
  formatPKR,
  STORE_CONFIG,
} from "@/lib/format";
import type { Product, ProductReview } from "@/types/store";

export function ProductDetailClient({
  product,
  relatedProducts,
  initialVariantId,
}: {
  product: Product;
  relatedProducts: Product[];
  initialVariantId?: string;
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, wishlist, trackRecentlyViewed } =
    useStore();

  const initialVariant =
    (initialVariantId
      ? product.variants.find((v) => v.id === initialVariantId)
      : undefined) ||
    product.variants.find((v) => v.inStock) ||
    product.variants[0];

  const [selectedVariant, setSelectedVariant] = useState(initialVariant);
  const [selectedImage, setSelectedImage] = useState(
    initialVariant?.image || product.images[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<
    "description" | "certifications" | "reviews"
  >("description");
  const [reviews, setReviews] = useState<ProductReview[]>(product.reviews);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [revName, setRevName] = useState("");
  const [revTitle, setRevTitle] = useState("");
  const [revComment, setRevComment] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revSubmitting, setRevSubmitting] = useState(false);

  // Show the scroll-driven Farm-to-Jar process story ONLY ONCE per customer per product
  const SEEN_PROCESS_KEY = "elaris_seen_process_v4";
  const [showProcessStory, setShowProcessStory] = useState(false);
  const [processChecked, setProcessChecked] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SEEN_PROCESS_KEY);
      const seenList: string[] = raw ? JSON.parse(raw) : [];
      if (!seenList.includes(product.slug)) {
        setShowProcessStory(true);
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      } else {
        setShowProcessStory(false);
      }
    } catch {
      setShowProcessStory(true);
    }
    setProcessChecked(true);
  }, [product.slug]);

  const markProcessSeen = () => {
    try {
      const raw = localStorage.getItem(SEEN_PROCESS_KEY);
      const seenList: string[] = raw ? JSON.parse(raw) : [];
      if (!seenList.includes(product.slug)) {
        localStorage.setItem(
          SEEN_PROCESS_KEY,
          JSON.stringify([...seenList, product.slug])
        );
      }
    } catch {
      // ignore storage errors
    }
  };

  const replayProcessStory = () => {
    setShowProcessStory(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    trackRecentlyViewed(product.slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug]);

  const isWished = wishlist.includes(product.id);
  const currentPrice = selectedVariant?.price ?? product.price;
  const currentRegular = selectedVariant?.regularPrice ?? product.regularPrice;
  const isCurrentInStock =
    product.inStock && (selectedVariant?.inStock ?? true);
  const discount = calcDiscountPercent(currentRegular, currentPrice);
  const scaleClass = selectedVariant
    ? getVariantScaleClass(selectedVariant.label)
    : "";

  const whatsappMessage = buildSingleProductWhatsAppMessage({
    title: product.title,
    variantLabel: selectedVariant?.label || "Standard",
    quantity,
    unitPrice: currentPrice,
  });
  const whatsappUrl = buildWhatsAppOrderUrl(whatsappMessage);

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, quantity);
    router.push("/checkout");
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    setRevSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: product.slug,
          author: revName,
          rating: revRating,
          title: revTitle,
          comment: revComment,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        review?: ProductReview;
      };
      if (data.success && data.review) {
        setReviews((prev) => [data.review!, ...prev]);
        setRevName("");
        setRevTitle("");
        setRevComment("");
        setReviewFormOpen(false);
      }
    } finally {
      setRevSubmitting(false);
    }
  };

  const scrollToBuyBox = () => {
    markProcessSeen();
    const el = document.getElementById("product-buy-box");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Apple-Style Top Scroll-Driven Farm-to-Jar Product Assembly (Shown Once Per Customer Per Product) */}
      {showProcessStory && (
        <AppleProductScrollStory
          product={product}
          onSkipToBuy={scrollToBuyBox}
          onComplete={markProcessSeen}
        />
      )}

      <div
        id="product-buy-box"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 scroll-mt-20"
      >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <nav className="text-xs text-brand-muted flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-brand-emerald">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/collections/${product.categorySlug}`}
            className="hover:text-brand-emerald"
          >
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="text-brand-ink font-medium">{product.title}</span>
        </nav>

        {processChecked && !showProcessStory && (
          <button
            type="button"
            onClick={replayProcessStory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-surface hover:bg-brand-emerald hover:text-brand-gold-light border border-brand-gold/60 text-brand-emerald text-[11px] font-bold uppercase tracking-wider transition"
          >
            <Film className="w-3.5 h-3.5" />
            Watch Making Process
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden border border-brand-border bg-brand-emerald-dark/5 relative">
            <img
              src={selectedImage}
              alt={`${product.title}${
                selectedVariant ? ` — ${selectedVariant.label}` : ""
              }`}
              className={`w-full h-full object-cover transition-transform duration-300 ${scaleClass}`}
            />
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              {isCurrentInStock ? (
                <span className="bg-brand-emerald text-brand-gold-light border border-brand-gold/50 text-xs font-bold px-3 py-1 rounded-full">
                  In Stock
                </span>
              ) : (
                <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Out of Stock
                </span>
              )}
              {discount > 0 && isCurrentInStock && (
                <span className="bg-brand-green text-white text-xs font-bold px-3 py-1 rounded-full">
                  Save {discount}%
                </span>
              )}
              {selectedVariant && (
                <span className="bg-brand-gold text-brand-emerald-dark text-xs font-extrabold px-3 py-1 rounded-full">
                  {selectedVariant.label}
                </span>
              )}
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                    selectedImage === img
                      ? "border-brand-emerald"
                      : "border-brand-border opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Buy Box */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
              {product.vendor} • {product.categoryName}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-brand-ink mt-1">
              {product.title}
            </h1>
            {product.urduTitle && (
              <p className="text-sm text-brand-muted mt-1 font-medium">
                {product.urduTitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5 text-brand-gold">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("reviews")}
              className="text-xs font-medium text-brand-muted hover:text-brand-emerald underline"
            >
              {product.reviewCount + (reviews.length - product.reviews.length)}{" "}
              verified reviews
            </button>
          </div>

          <div className="flex items-baseline gap-3 pt-1">
            <span className="text-3xl font-bold text-brand-emerald">
              {formatPKR(currentPrice)}
            </span>
            {currentRegular > currentPrice && (
              <span className="text-base text-brand-muted line-through">
                {formatPKR(currentRegular)}
              </span>
            )}
          </div>

          <p className="text-sm text-brand-muted leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Variants */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-ink mb-2.5">
              Select Pack Size:{" "}
              <span className="text-brand-emerald">
                {selectedVariant?.label}
              </span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.variants.map((variant) => {
                const active = selectedVariant?.id === variant.id;
                const vInStock = product.inStock && variant.inStock;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => {
                      setSelectedVariant(variant);
                      if (variant.image) {
                        setSelectedImage(variant.image);
                      } else {
                        setSelectedImage(product.images[0]);
                      }
                    }}
                    className={`px-4 py-2.5 rounded-md border text-xs font-semibold transition relative ${
                      active
                        ? "border-brand-emerald bg-brand-emerald text-brand-cream"
                        : "border-brand-border bg-white text-brand-ink hover:border-brand-emerald"
                    } ${!vInStock ? "opacity-65" : ""}`}
                  >
                    {variant.label} — {formatPKR(variant.price)}
                    {!vInStock && (
                      <span className="ml-2 px-1.5 py-0.5 text-[10px] rounded bg-red-600 text-white font-bold">
                        Out of Stock
                      </span>
                    )}
                    {vInStock && variant.badgeText && (
                      <span className="ml-2 px-1.5 py-0.5 text-[10px] rounded bg-brand-gold text-brand-emerald-dark font-bold">
                        {variant.badgeText}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-brand-border rounded-md">
                <button
                  type="button"
                  disabled={!isCurrentInStock}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 hover:bg-brand-surface disabled:opacity-40"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold">{quantity}</span>
                <button
                  type="button"
                  disabled={!isCurrentInStock}
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-3 hover:bg-brand-surface disabled:opacity-40"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!isCurrentInStock}
                onClick={() => addToCart(product, selectedVariant, quantity)}
                className="flex-1 py-3.5 px-5 rounded-md bg-brand-emerald hover:bg-brand-emerald-dark disabled:bg-gray-300 disabled:text-gray-600 text-brand-cream font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
              >
                <ShoppingCart className="w-4 h-4" />
                {isCurrentInStock ? "Add to Cart" : "Out of Stock"}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className={`p-3.5 rounded-md border transition ${
                  isWished
                    ? "border-brand-emerald bg-brand-emerald text-white"
                    : "border-brand-border text-brand-ink hover:border-brand-emerald"
                }`}
              >
                <Heart className={`w-4 h-4 ${isWished ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={!isCurrentInStock}
                onClick={handleBuyNow}
                className="py-3.5 px-5 rounded-md bg-brand-ink hover:bg-black disabled:bg-gray-300 disabled:text-gray-600 text-white font-bold text-xs uppercase tracking-wider transition"
              >
                {isCurrentInStock ? "Proceed to WhatsApp Checkout" : "Currently Out of Stock"}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-md bg-[#25D366] hover:bg-[#1fb857] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Trust Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-lg bg-brand-surface border border-brand-border flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-brand-ink">
                  7 Days Easy Return
                </p>
                <p className="text-[11px] text-brand-muted">
                  Purity guarantee — return within 7 days if unsatisfied.
                </p>
              </div>
            </div>
            <div className="p-3.5 rounded-lg bg-brand-surface border border-brand-border flex items-start gap-3">
              <Truck className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-brand-ink">
                  Fast Delivery (2–4 Days)
                </p>
                <p className="text-[11px] text-brand-muted">
                  Nationwide Cash on Delivery via trusted couriers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-14 border-t border-brand-border pt-8">
        <div className="flex gap-6 border-b border-brand-border mb-6">
          {(
            [
              ["description", "Description & Benefits"],
              ["certifications", "Purity & Certifications"],
              ["reviews", `Customer Reviews (${reviews.length})`],
            ] as const
          ).map(([tabKey, label]) => (
            <button
              key={tabKey}
              type="button"
              onClick={() => setActiveTab(tabKey)}
              className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${
                activeTab === tabKey
                  ? "border-brand-emerald text-brand-emerald"
                  : "border-transparent text-brand-muted hover:text-brand-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === "description" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm text-brand-ink leading-relaxed">
            <div>
              <h3 className="font-bold text-base mb-3">About This Product</h3>
              <p className="text-brand-muted">{product.description}</p>
            </div>
            <div>
              <h3 className="font-bold text-base mb-3">Key Benefits</h3>
              <ul className="space-y-2.5">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-1" />
                    <span className="text-brand-muted">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "certifications" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {product.certifications.map((cert) => (
              <div
                key={cert}
                className="p-4 rounded-lg border border-brand-border bg-brand-surface flex items-center gap-3"
              >
                <ShieldCheck className="w-6 h-6 text-brand-emerald shrink-0" />
                <span className="text-sm font-medium text-brand-ink">{cert}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-brand-ink">
                  Customer Reviews
                </h3>
                <p className="text-xs text-brand-muted">
                  Average rating {product.rating.toFixed(1)} out of 5 stars
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={STORE_CONFIG.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-md border border-brand-gold bg-brand-surface hover:bg-brand-gold hover:text-brand-emerald-dark text-brand-emerald text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition"
                >
                  <Star className="w-3.5 h-3.5 fill-current" />
                  Rate on Google
                </a>
                <button
                  type="button"
                  onClick={() => setReviewFormOpen((o) => !o)}
                  className="px-4 py-2.5 rounded-md bg-brand-emerald text-brand-cream text-xs font-bold uppercase tracking-wider"
                >
                  {reviewFormOpen ? "Cancel" : "Write a Review"}
                </button>
              </div>
            </div>

            {reviewFormOpen && (
              <form
                onSubmit={handleSubmitReview}
                className="p-5 border border-brand-border rounded-lg bg-brand-surface space-y-4 max-w-xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="Your Name"
                    className="px-3 py-2 text-sm border border-brand-border rounded bg-white"
                  />
                  <select
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="px-3 py-2 text-sm border border-brand-border rounded bg-white"
                  >
                    <option value={5}>5 Stars — Excellent</option>
                    <option value={4}>4 Stars — Very Good</option>
                    <option value={3}>3 Stars — Good</option>
                    <option value={2}>2 Stars — Fair</option>
                    <option value={1}>1 Star — Poor</option>
                  </select>
                </div>
                <input
                  value={revTitle}
                  onChange={(e) => setRevTitle(e.target.value)}
                  placeholder="Review Title"
                  className="w-full px-3 py-2 text-sm border border-brand-border rounded bg-white"
                />
                <textarea
                  required
                  rows={3}
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Share your experience with purity, taste & delivery..."
                  className="w-full px-3 py-2 text-sm border border-brand-border rounded bg-white"
                />
                <button
                  type="submit"
                  disabled={revSubmitting}
                  className="px-5 py-2.5 rounded bg-brand-emerald text-white text-xs font-bold uppercase"
                >
                  {revSubmitting ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            )}

            {reviews.length === 0 ? (
              <p className="text-sm text-brand-muted">
                No reviews written yet. Be the first to review this product!
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 border border-brand-border rounded-lg bg-white space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-brand-gold">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[11px] text-brand-muted">
                        {r.date}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-brand-ink">{r.title}</p>
                    <p className="text-xs text-brand-muted">{r.comment}</p>
                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-xs font-semibold text-brand-ink">
                        {r.author}
                      </span>
                      {r.verified && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-green-light text-brand-emerald font-semibold">
                          Verified
                        </span>
                      )}
                    </div>
                    {r.reply && (
                      <div className="mt-2 p-2.5 rounded bg-brand-surface text-xs text-brand-muted border-l-2 border-brand-emerald">
                        <strong className="text-brand-ink">Elaris Naturals:</strong>{" "}
                        {r.reply}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-14 border-t border-brand-border pt-10">
          <h2 className="text-xl font-bold text-brand-ink uppercase tracking-wide mb-6">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {relatedProducts.slice(0, 4).map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
