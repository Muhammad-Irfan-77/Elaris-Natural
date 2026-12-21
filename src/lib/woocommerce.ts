import { CATEGORIES, COUPONS, PRODUCTS } from "@/data/catalog";
import { STORE_CONFIG } from "@/lib/format";
import { readStockOverrides, type StockOverrides } from "@/lib/stock";
import type {
  Category,
  CreateOrderInput,
  CreateOrderResult,
  Product,
  ProductReview,
  ProductVariant,
} from "@/types/store";

const WC_URL = process.env.NEXT_PUBLIC_WC_URL?.replace(/\/$/, "") || "";
const WC_KEY = process.env.WC_CONSUMER_KEY || "";
const WC_SECRET = process.env.WC_CONSUMER_SECRET || "";

export function isWooCommerceConfigured(): boolean {
  return (
    Boolean(WC_URL) &&
    Boolean(WC_KEY) &&
    Boolean(WC_SECRET) &&
    !WC_URL.includes("yourdomain.com") &&
    !WC_KEY.includes("xxxx")
  );
}

async function wcFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const separator = endpoint.includes("?") ? "&" : "?";
  const url = `${WC_URL}/wp-json/wc/v3/${endpoint}${separator}consumer_key=${encodeURIComponent(
    WC_KEY
  )}&consumer_secret=${encodeURIComponent(WC_SECRET)}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    next: options.method === "POST" ? undefined : { revalidate: 60 },
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`WooCommerce API ${res.status}: ${errText}`);
  }

  return (await res.json()) as T;
}

interface WCRawProduct {
  id: number;
  slug: string;
  name: string;
  price: string;
  regular_price: string;
  sale_price: string;
  stock_status: string;
  featured: boolean;
  average_rating: string;
  rating_count: number;
  short_description: string;
  description: string;
  categories: { id: number; name: string; slug: string }[];
  tags: { id: number; name: string; slug: string }[];
  images: { src: string; alt: string }[];
  variations: number[];
}

interface WCRawVariation {
  id: number;
  price: string;
  regular_price: string;
  stock_status: string;
  attributes: { name: string; option: string }[];
}

interface WCRawCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
  image?: { src: string } | null;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function mapWcProduct(
  raw: WCRawProduct,
  variations: WCRawVariation[] = []
): Product {
  const price = Number(raw.price || raw.sale_price || raw.regular_price || 0);
  const regularPrice = Number(raw.regular_price || price || 0);
  const primaryCat = raw.categories?.[0] || {
    slug: "all",
    name: "Organic Food",
  };

  const mappedVariants: ProductVariant[] =
    variations.length > 0
      ? variations.map((v) => ({
          id: `wc-var-${v.id}`,
          wcVariationId: v.id,
          label:
            v.attributes.map((a) => a.option).join(" / ") || `Option #${v.id}`,
          price: Number(v.price || price),
          regularPrice: Number(v.regular_price || regularPrice),
          inStock: v.stock_status === "instock",
        }))
      : [
          {
            id: `wc-default-${raw.id}`,
            label: "Standard Pack",
            price,
            regularPrice,
            inStock: raw.stock_status === "instock",
          },
        ];

  return {
    id: `wc-${raw.id}`,
    wcProductId: raw.id,
    slug: raw.slug,
    title: raw.name,
    vendor: STORE_CONFIG.name.toUpperCase(),
    categorySlug: primaryCat.slug,
    categoryName: primaryCat.name,
    tags: raw.tags?.map((t) => t.slug) || [],
    price,
    regularPrice,
    inStock: raw.stock_status === "instock",
    isFeatured: raw.featured,
    badge:
      regularPrice > price
        ? `Save ${Math.round(((regularPrice - price) / regularPrice) * 100)}%`
        : undefined,
    rating: Number(raw.average_rating || 4.9),
    reviewCount: raw.rating_count || 0,
    shortDescription: stripHtml(raw.short_description || ""),
    description: stripHtml(raw.description || raw.short_description || ""),
    benefits: [
      "100% Pure & Natural Organic Sourcing",
      "Packed Hygienically in Sealed Jars",
      "Fast Nationwide Delivery Across Pakistan",
    ],
    certifications: ["Quality & Purity Verified Batch"],
    images:
      raw.images?.length > 0
        ? raw.images.map((i) => i.src)
        : ["/images/Elaris_Karak_Sidr_Honey_Square_Unlabelled_1080x1080.jpg.jpeg"],
    variants: mappedVariants,
    reviews: [],
  };
}

export async function getCategories(): Promise<Category[]> {
  if (!isWooCommerceConfigured()) {
    return CATEGORIES.map((c) => ({
      ...c,
      productCount:
        c.slug === "all-products" || c.slug === "all"
          ? PRODUCTS.length
          : PRODUCTS.filter(
              (p) => p.categorySlug === c.slug || p.tags.includes(c.slug)
            ).length,
    }));
  }

  try {
    const rawCats = await wcFetch<WCRawCategory[]>(
      "products/categories?per_page=50&hide_empty=true"
    );
    return rawCats.map((c) => ({
      slug: c.slug,
      name: c.name,
      description: stripHtml(c.description || ""),
      image: c.image?.src || "/images/products/cow-desi-ghee.jpg",
      productCount: c.count,
    }));
  } catch {
    return CATEGORIES;
  }
}

function applyStockOverrides(
  product: Product,
  overrides: StockOverrides
): Product {
  const productOverride = overrides.products[product.id];
  const variants = product.variants.map((v) => {
    const varOverride = overrides.variants[v.id];
    const variantInStock =
      typeof varOverride === "boolean"
        ? varOverride
        : typeof productOverride === "boolean"
        ? productOverride
        : v.inStock;
    return { ...v, inStock: variantInStock };
  });

  const anyVariantInStock = variants.some((v) => v.inStock);
  const inStock =
    typeof productOverride === "boolean"
      ? productOverride && (variants.length === 0 || anyVariantInStock)
      : variants.length > 0
      ? anyVariantInStock
      : product.inStock;

  return {
    ...product,
    inStock,
    variants,
  };
}

export async function getProducts(options?: {
  categorySlug?: string;
  search?: string;
  inStockOnly?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
}): Promise<Product[]> {
  let list: Product[] = PRODUCTS;

  if (isWooCommerceConfigured()) {
    try {
      const rawProducts = await wcFetch<WCRawProduct[]>(
        "products?per_page=100&status=publish"
      );
      list = rawProducts.map((p) => mapWcProduct(p));
    } catch {
      list = PRODUCTS;
    }
  }

  const overrides = await readStockOverrides();
  list = list.map((p) => applyStockOverrides(p, overrides));

  if (
    options?.categorySlug &&
    options.categorySlug !== "all" &&
    options.categorySlug !== "all-products"
  ) {
    const cat = options.categorySlug;
    list = list.filter(
      (p) => p.categorySlug === cat || p.tags.includes(cat)
    );
  }

  if (options?.search) {
    const q = options.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.urduTitle || "").toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (options?.inStockOnly) {
    list = list.filter((p) => p.inStock);
  }

  if (typeof options?.minPrice === "number") {
    list = list.filter((p) => p.price >= options.minPrice!);
  }

  if (typeof options?.maxPrice === "number") {
    list = list.filter((p) => p.price <= options.maxPrice!);
  }

  switch (options?.sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list = [...list].sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return list;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isWooCommerceConfigured()) {
    try {
      const rawList = await wcFetch<WCRawProduct[]>(
        `products?slug=${encodeURIComponent(slug)}&status=publish`
      );
      if (rawList.length > 0) {
        const raw = rawList[0];
        let variations: WCRawVariation[] = [];
        if (raw.variations && raw.variations.length > 0) {
          variations = await wcFetch<WCRawVariation[]>(
            `products/${raw.id}/variations?per_page=50`
          );
        }
        const product = mapWcProduct(raw, variations);
        try {
          const reviews = await wcFetch<
            {
              id: number;
              reviewer: string;
              rating: number;
              review: string;
              date_created: string;
              verified: boolean;
            }[]
          >(`products/reviews?product=${raw.id}`);
          product.reviews = reviews.map((r) => ({
            id: String(r.id),
            author: r.reviewer,
            rating: r.rating,
            title: "Customer Review",
            comment: stripHtml(r.review),
            date: r.date_created.slice(0, 10),
            verified: r.verified,
          }));
        } catch {
          // ignore review fetch errors
        }
        const overrides = await readStockOverrides();
        return applyStockOverrides(product, overrides);
      }
    } catch {
      // fall back to local demo catalog
    }
  }

  const found = PRODUCTS.find((p) => p.slug === slug);
  if (!found) return null;
  const overrides = await readStockOverrides();
  return applyStockOverrides(found, overrides);
}

export function validateCoupon(code: string, subtotal: number) {
  const normalized = code.trim().toUpperCase();
  const coupon = COUPONS.find((c) => c.code === normalized);
  if (!coupon) {
    return { valid: false, discount: 0, message: "Invalid coupon code." };
  }
  if (coupon.minSpend && subtotal < coupon.minSpend) {
    return {
      valid: false,
      discount: 0,
      message: `Minimum order Rs.${coupon.minSpend.toLocaleString()} required for ${coupon.code}.`,
    };
  }
  const discount =
    coupon.type === "percent"
      ? Math.round((subtotal * coupon.value) / 100)
      : coupon.value;
  return {
    valid: true,
    discount: Math.min(discount, subtotal),
    message: `${coupon.code} applied (${coupon.description})`,
  };
}

export async function createStoreOrder(
  input: CreateOrderInput
): Promise<CreateOrderResult> {
  const subtotal = input.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const couponResult = input.couponCode
    ? validateCoupon(input.couponCode, subtotal)
    : { valid: false, discount: 0, message: "" };
  const discount = couponResult.valid ? couponResult.discount : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shippingFee =
    discountedSubtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.flatShippingFee;
  const total = discountedSubtotal + shippingFee;

  if (isWooCommerceConfigured()) {
    const wcPaymentMap = {
      cod: { id: "cod", title: "Cash on Delivery" },
      bank_transfer: { id: "bacs", title: "Direct Bank Transfer" },
      jazzcash: {
        id: "jazzcash",
        title: "JazzCash (Mobile Wallet / Visa / Mastercard)",
      },
      online_gateway: {
        id: "safepay",
        title: "Card / JazzCash / Easypaisa (WooCommerce Checkout)",
      },
    }[input.paymentMethod];

    const lineItems = input.items
      .filter((i) => typeof i.wcProductId === "number")
      .map((i) => ({
        product_id: i.wcProductId,
        variation_id: i.wcVariationId || undefined,
        quantity: i.quantity,
      }));

    if (lineItems.length > 0) {
      const wcOrder = await wcFetch<{
        id: number;
        number: string;
        payment_url?: string;
        total: string;
      }>("orders", {
        method: "POST",
        body: JSON.stringify({
          payment_method: wcPaymentMap.id,
          payment_method_title: wcPaymentMap.title,
          set_paid: false,
          billing: {
            first_name: input.customer.firstName,
            last_name: input.customer.lastName,
            address_1: input.customer.address,
            city: input.customer.city,
            postcode: input.customer.postalCode || "",
            country: "PK",
            email: input.customer.email,
            phone: input.customer.phone,
          },
          shipping: {
            first_name: input.customer.firstName,
            last_name: input.customer.lastName,
            address_1: input.customer.address,
            city: input.customer.city,
            postcode: input.customer.postalCode || "",
            country: "PK",
          },
          customer_note: input.customer.notes || "",
          line_items: lineItems,
          shipping_lines: [
            {
              method_id: shippingFee === 0 ? "free_shipping" : "flat_rate",
              method_title:
                shippingFee === 0 ? "Free Shipping" : "Standard Courier (PK)",
              total: String(shippingFee),
            },
          ],
          coupon_lines:
            couponResult.valid && input.couponCode
              ? [{ code: input.couponCode.trim().toUpperCase() }]
              : [],
        }),
      });

      return {
        success: true,
        orderNumber: wcOrder.number || String(wcOrder.id),
        wcOrderId: wcOrder.id,
        mode: "woocommerce",
        total: Number(wcOrder.total || total),
        shippingFee,
        discount,
        paymentMethod: input.paymentMethod,
        paymentRedirectUrl:
          input.paymentMethod === "online_gateway"
            ? wcOrder.payment_url
            : undefined,
        message: "Order successfully created in WooCommerce!",
      };
    }
  }

  const demoOrderNumber = `EN-${Math.floor(100000 + Math.random() * 900000)}`;
  return {
    success: true,
    orderNumber: demoOrderNumber,
    mode: "demo",
    total,
    shippingFee,
    discount,
    paymentMethod: input.paymentMethod,
    message:
      "Demo order confirmed! Connect Hostinger WooCommerce keys in .env.local to sync live orders & payment plugins.",
  };
}

export async function markWooCommerceOrderPaid(
  wcOrderId: string | number,
  transactionId: string,
  note?: string
): Promise<boolean> {
  if (!isWooCommerceConfigured()) return false;
  const idNum = Number(wcOrderId);
  if (!Number.isFinite(idNum) || idNum <= 0) return false;

  try {
    await wcFetch(`orders/${idNum}`, {
      method: "PUT",
      body: JSON.stringify({
        status: "processing",
        set_paid: true,
        transaction_id: transactionId,
        customer_note: note || undefined,
      }),
    });
    return true;
  } catch {
    return false;
  }
}

export async function updateWooCommerceStockStatus(options: {
  wcProductId: number;
  wcVariationId?: number;
  inStock: boolean;
}): Promise<boolean> {
  if (!isWooCommerceConfigured()) return false;
  const endpoint = options.wcVariationId
    ? `products/${options.wcProductId}/variations/${options.wcVariationId}`
    : `products/${options.wcProductId}`;

  try {
    await wcFetch(endpoint, {
      method: "PUT",
      body: JSON.stringify({
        stock_status: options.inStock ? "instock" : "outofstock",
      }),
    });
    return true;
  } catch {
    return false;
  }
}

export async function submitProductReview(
  slug: string,
  review: Omit<ProductReview, "id" | "date" | "verified">
): Promise<{ success: boolean; review: ProductReview }> {
  const newReview: ProductReview = {
    id: `rev-${Date.now()}`,
    author: review.author,
    rating: review.rating,
    title: review.title,
    comment: review.comment,
    date: new Date().toISOString().slice(0, 10),
    verified: false,
  };

  if (isWooCommerceConfigured()) {
    const product = await getProductBySlug(slug);
    if (product?.wcProductId) {
      await wcFetch("products/reviews", {
        method: "POST",
        body: JSON.stringify({
          product_id: product.wcProductId,
          review: `${review.title ? review.title + " — " : ""}${review.comment}`,
          reviewer: review.author,
          reviewer_email: "customer@thulnaturals.com",
          rating: review.rating,
        }),
      });
    }
  }

  return { success: true, review: newReview };
}
