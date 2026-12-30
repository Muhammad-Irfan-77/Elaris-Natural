import type { CartItem } from "@/types/store";

export const STORE_CONFIG = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Elaris Naturals",
  tagline: "Pure • Natural • Goodness",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || "+92 303 5559124",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923035559124",
  whatsappDisplay: "+92 303 5559124",
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "sales@elarisnaturals.com",
  googleReviewUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
    "https://www.google.com/search?q=Elaris+Naturals+Pakistan+reviews",
  address: "Lahore, Pakistan — Nationwide Retail & Wholesale Delivery",
  freeShippingThreshold: Number(
    process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD || 10000
  ),
  flatShippingFee: Number(process.env.NEXT_PUBLIC_FLAT_SHIPPING_FEE || 250),
  currency: "PKR",
};

export function formatPKR(amount: number): string {
  return `Rs.${amount.toLocaleString("en-PK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPKRCompact(amount: number): string {
  return `Rs.${amount.toLocaleString("en-PK")}`;
}

export function calcDiscountPercent(regular: number, sale: number): number {
  if (!regular || regular <= sale) return 0;
  return Math.round(((regular - sale) / regular) * 100);
}

export function buildWhatsAppOrderUrl(message: string): string {
  const num = STORE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://api.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(
    message
  )}`;
}

export function buildFormattedWhatsAppOrderMessage(params: {
  orderRef: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  grandTotal: number;
  customer: {
    fullName: string;
    phone: string;
    city: string;
    address: string;
    postalCode?: string;
    email?: string;
    notes?: string;
  };
}): string {
  const today = new Date().toLocaleDateString("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const itemLines = params.items
    .map((item, idx) => {
      const cleanTitle = item.title.split("|")[0].trim();
      const lineTotal = formatPKRCompact(item.price * item.quantity);
      const unitPrice = formatPKRCompact(item.price);
      return `${idx + 1}. *${cleanTitle}*\n   • Pack Size: ${item.variantLabel}\n   • Qty: ${item.quantity} × ${unitPrice} = *${lineTotal}*`;
    })
    .join("\n\n");

  const summaryLines = [
    `• Subtotal: ${formatPKRCompact(params.subtotal)}`,
    ...(params.discount > 0
      ? [
          `• Discount${params.couponCode ? ` (${params.couponCode.toUpperCase()})` : ""}: -${formatPKRCompact(params.discount)}`,
        ]
      : []),
    `• Shipping: ${
      params.shippingFee === 0
        ? "FREE 🎉"
        : formatPKRCompact(params.shippingFee)
    }`,
    `✅ *Grand Total: ${formatPKRCompact(params.grandTotal)}*`,
  ].join("\n");

  const customerLines = [
    `• Name: *${params.customer.fullName}*`,
    `• Phone: ${params.customer.phone}`,
    `• City: ${params.customer.city}`,
    `• Address: ${params.customer.address}${
      params.customer.postalCode ? ` (${params.customer.postalCode})` : ""
    }`,
    ...(params.customer.email ? [`• Email: ${params.customer.email}`] : []),
    ...(params.customer.notes ? [`• Notes: ${params.customer.notes}`] : []),
  ].join("\n");

  return [
    `🌿 *NEW ORDER — ${STORE_CONFIG.name.toUpperCase()}* 🌿`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `🧾 *Order Ref:* #${params.orderRef}`,
    `📅 *Date:* ${today}`,
    ``,
    `🛒 *ORDER ITEMS*`,
    itemLines,
    ``,
    `💰 *BILLING SUMMARY*`,
    summaryLines,
    ``,
    `📍 *DELIVERY DETAILS*`,
    customerLines,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `🙏 Assalam-o-Alaikum! Please confirm my order & delivery timeline. JazakAllah!`,
  ].join("\n");
}

export function buildSingleProductWhatsAppMessage(params: {
  title: string;
  variantLabel: string;
  quantity: number;
  unitPrice: number;
}): string {
  const cleanTitle = params.title.split("|")[0].trim();
  const total = params.unitPrice * params.quantity;
  return [
    `🌿 *QUICK ORDER — ${STORE_CONFIG.name.toUpperCase()}* 🌿`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `🛒 *Product:* ${cleanTitle}`,
    `📦 *Pack Size:* ${params.variantLabel}`,
    `🔢 *Quantity:* ${params.quantity}`,
    `💰 *Total Price:* ${formatPKRCompact(total)}`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `🙏 Assalam-o-Alaikum! I would like to order this product. Please confirm availability & delivery details.`,
  ].join("\n");
}
