"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STORE_CONFIG } from "@/lib/format";
import type { CartItem, Product, ProductVariant } from "@/types/store";

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, variant?: ProductVariant, quantity?: number) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  changeCartVariant: (oldVariantId: string, newVariant: ProductVariant) => void;
  removeFromCart: (variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  trackRecentlyViewed: (slug: string) => void;
  cartCount: number;
  cartSubtotal: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "thul_cart_v1";
const WISHLIST_KEY = "thul_wishlist_v1";
const RECENT_KEY = "thul_recent_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      const savedWish = localStorage.getItem(WISHLIST_KEY);
      const savedRecent = localStorage.getItem(RECENT_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
      if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewed));
    } catch {}
  }, [recentlyViewed, hydrated]);

  const addToCart = (
    product: Product,
    variant?: ProductVariant,
    quantity = 1
  ) => {
    const selectedVariant = variant || product.variants[0] || {
      id: product.id,
      label: "Standard",
      price: product.price,
      regularPrice: product.regularPrice,
      inStock: product.inStock,
    };

    setCart((prev) => {
      const existing = prev.find((i) => i.variantId === selectedVariant.id);
      if (existing) {
        return prev.map((i) =>
          i.variantId === selectedVariant.id
            ? {
                ...i,
                quantity: i.quantity + quantity,
                availableVariants: product.variants,
              }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          wcProductId: product.wcProductId,
          variantId: selectedVariant.id,
          wcVariationId: selectedVariant.wcVariationId,
          slug: product.slug,
          title: product.title,
          variantLabel: selectedVariant.label,
          price: selectedVariant.price,
          regularPrice: selectedVariant.regularPrice,
          image:
            selectedVariant.image ||
            product.images[0] ||
            "/images/products/01-pure-beri-honey.webp",
          quantity,
          availableVariants: product.variants,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.variantId !== variantId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.variantId === variantId ? { ...i, quantity } : i))
    );
  };

  const changeCartVariant = (
    oldVariantId: string,
    newVariant: ProductVariant
  ) => {
    if (oldVariantId === newVariant.id) return;
    setCart((prev) => {
      const source = prev.find((i) => i.variantId === oldVariantId);
      if (!source) return prev;
      const targetExists = prev.find((i) => i.variantId === newVariant.id);

      if (targetExists) {
        return prev
          .filter((i) => i.variantId !== oldVariantId)
          .map((i) =>
            i.variantId === newVariant.id
              ? { ...i, quantity: i.quantity + source.quantity }
              : i
          );
      }

      return prev.map((i) =>
        i.variantId === oldVariantId
          ? {
              ...i,
              variantId: newVariant.id,
              wcVariationId: newVariant.wcVariationId,
              variantLabel: newVariant.label,
              price: newVariant.price,
              regularPrice: newVariant.regularPrice,
              image: newVariant.image || i.image,
            }
          : i
      );
    });
  };

  const removeFromCart = (variantId: string) => {
    setCart((prev) => prev.filter((i) => i.variantId !== variantId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const trackRecentlyViewed = (slug: string) => {
    setRecentlyViewed((prev) =>
      [slug, ...prev.filter((s) => s !== slug)].slice(0, 6)
    );
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [cart]
  );

  const amountToFreeShipping = Math.max(
    0,
    STORE_CONFIG.freeShippingThreshold - cartSubtotal
  );

  const freeShippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / STORE_CONFIG.freeShippingThreshold) * 100)
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        recentlyViewed,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        updateQuantity,
        changeCartVariant,
        removeFromCart,
        clearCart,
        toggleWishlist,
        trackRecentlyViewed,
        cartCount,
        cartSubtotal,
        amountToFreeShipping,
        freeShippingProgress,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
