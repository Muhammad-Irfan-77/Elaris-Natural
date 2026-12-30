"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPKRCompact, STORE_CONFIG } from "@/lib/format";
import type { Product } from "@/types/store";

const NAV_LINKS = [
  { label: "All Products", href: "/collections/all" },
  { label: "Honey", href: "/collections/honey" },
  { label: "Desi Ghee", href: "/collections/desi-ghee" },
  { label: "Dry Fruits", href: "/collections/dry-fruits" },
  { label: "Dates", href: "/collections/dates" },
  { label: "Seeds", href: "/collections/seeds" },
  { label: "Organic Foods", href: "/collections/organic-foods" },
  { label: "Family Packages", href: "/collections/family-packages" },
  { label: "Duo Plan", href: "/collections/duo-plan" },
  { label: "Wholesale", href: "/pages/wholesale" },
];

export function Header() {
  const { cartCount, wishlist, openCart } = useStore();
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}`
        );
        const data = (await res.json()) as { products?: Product[] };
        setResults(data.products || []);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {showAnnouncement && (
        <div className="bg-brand-emerald-dark text-brand-cream text-[11px] sm:text-xs py-2 px-4 relative flex items-center justify-center border-b border-brand-gold/40">
          <p className="text-center font-medium tracking-wide flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold-light hidden sm:inline" />
            <span>
              Free Nationwide Delivery Above{" "}
              <span className="text-brand-gold-light font-bold">
                Rs. {STORE_CONFIG.freeShippingThreshold.toLocaleString()}
              </span>{" "}
              • 100% Pure Retail &amp; Wholesale
            </span>
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Close announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-cream/75 hover:text-brand-gold-light p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Cream Logo & Action Bar (seamlessly matches page #FDFAF2 with transparent finalized logo) */}
      <div className="bg-brand-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[72px] sm:h-[84px] gap-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden p-2 -ml-2 text-brand-emerald hover:text-brand-gold-dark"
              >
                <Menu className="w-6 h-6" />
              </button>
              <Link href="/" className="flex items-center shrink-0">
                <img
                  src="/images/logos/Elaris_Logo_Wordmark_Transparent.png"
                  alt="Elaris Naturals"
                  className="sm:hidden h-10 w-auto object-contain"
                />
                <img
                  src="/images/logos/Elaris_Logo_Header_Transparent.png"
                  alt="Elaris Naturals"
                  className="hidden sm:block h-14 md:h-16 w-auto object-contain"
                />
              </Link>
            </div>

            <div className="hidden md:flex items-center flex-1 max-w-md mx-4 relative">
              <div className="relative w-full">
                <input
                  type="search"
                  value={query}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder="Search Honey, Desi Ghee, Dry Fruits, Dates, Seeds, Shakkar..."
                  className="w-full h-11 pl-4 pr-11 text-sm bg-brand-ivory border border-brand-border rounded-full focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/25 transition"
                />
                <Search className="w-4 h-4 text-brand-emerald absolute right-4 top-1/2 -translate-y-1/2" />
              </div>

              {searchOpen && query.trim().length > 0 && (
                <div className="absolute top-13 left-0 right-0 mt-1 bg-white border border-brand-gold/50 rounded-xl shadow-2xl p-3 z-50 max-h-96 overflow-y-auto">
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-brand-border text-xs text-brand-muted">
                    <span>
                      {searching ? "Searching..." : `${results.length} results`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSearchOpen(false)}
                      className="hover:text-brand-emerald font-medium"
                    >
                      Close
                    </button>
                  </div>
                  {results.length === 0 && !searching ? (
                    <p className="text-sm text-brand-muted py-4 text-center">
                      No matching products found.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {results.map((item) => (
                        <Link
                          key={item.id}
                          href={`/products/${item.slug}`}
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery("");
                          }}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-brand-surface transition"
                        >
                          <img
                            src={item.images[0]}
                            alt={item.title}
                            className="w-11 h-11 rounded-md object-cover border border-brand-border"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-brand-ink truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-brand-emerald font-bold">
                              {formatPKRCompact(item.price)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <a
                href={`tel:${STORE_CONFIG.supportPhone.replace(/\s+/g, "")}`}
                className="hidden xl:flex items-center gap-2.5 text-xs text-brand-ink hover:text-brand-emerald group"
              >
                <span className="w-9 h-9 rounded-full bg-brand-surface border border-brand-gold/50 flex items-center justify-center text-brand-emerald group-hover:bg-brand-emerald group-hover:text-brand-gold-light transition">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[10px] text-brand-muted uppercase tracking-wider">
                    WhatsApp / Order
                  </span>
                  <span className="font-bold text-brand-emerald">
                    {STORE_CONFIG.supportPhone}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Search"
                className="md:hidden p-2 text-brand-emerald hover:text-brand-gold-dark"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative p-2 rounded-full hover:bg-brand-surface text-brand-emerald transition"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-brand-gold text-brand-emerald-dark text-[10px] font-bold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={openCart}
                aria-label="Open shopping cart"
                className="relative flex items-center gap-2 bg-brand-emerald hover:bg-brand-emerald-dark text-brand-cream border border-brand-gold/60 px-3.5 py-2.5 rounded-full text-xs font-semibold shadow-sm transition"
              >
                <ShoppingBag className="w-4 h-4 text-brand-gold-light" />
                <span className="hidden sm:inline">Cart</span>
                <span className="bg-gradient-to-br from-brand-gold-light to-brand-gold text-brand-emerald-dark px-2 py-0.5 rounded-full text-[11px] font-bold leading-none">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="md:hidden pb-3">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Honey, Ghee, Dry Fruits, Dates, Seeds..."
                className="w-full h-10 px-4 text-sm bg-brand-ivory border border-brand-gold/50 rounded-full focus:outline-none focus:border-brand-emerald"
              />
              {query.trim().length > 0 && results.length > 0 && (
                <div className="mt-2 bg-white border border-brand-border rounded-xl shadow-md divide-y divide-brand-border">
                  {results.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.slug}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center justify-between px-3.5 py-2.5 text-sm"
                    >
                      <span className="truncate pr-2">{item.title}</span>
                      <span className="font-bold text-brand-emerald shrink-0">
                        {formatPKRCompact(item.price)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Royal Forest Green & Gold Navigation Strip */}
      <nav className="hidden lg:block bg-brand-emerald border-t border-brand-gold/30 border-b-2 border-b-brand-gold/80">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-7 h-11">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-wider text-brand-cream hover:text-brand-gold-light transition whitespace-nowrap py-1 border-b-2 border-transparent hover:border-brand-gold-light"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-brand-ivory h-full shadow-2xl flex flex-col border-r border-brand-gold/40">
            <div className="flex items-center justify-between px-4 py-3.5 bg-brand-ivory border-b-2 border-brand-gold">
              <img
                src="/images/logos/Elaris_Logo_Wordmark_Transparent.png"
                alt="Elaris Naturals"
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-brand-emerald"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-brand-border">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-5 py-3.5 text-sm font-semibold text-brand-ink hover:bg-brand-surface hover:text-brand-emerald"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/pages/about-us"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-5 py-3.5 text-sm font-semibold text-brand-ink hover:bg-brand-surface"
              >
                About Us
              </Link>
              <Link
                href="/pages/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-5 py-3.5 text-sm font-semibold text-brand-ink hover:bg-brand-surface"
              >
                Contact Us
              </Link>
            </div>
            <div className="p-4 bg-brand-emerald text-brand-cream text-xs">
              WhatsApp:{" "}
              <strong className="text-brand-gold-light">
                {STORE_CONFIG.whatsappDisplay}
              </strong>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
