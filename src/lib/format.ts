export const STORE_CONFIG = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Elaris Naturals",
  tagline: "Pure • Natural • Goodness",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || "+92 303 5559124",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923035559124",
  whatsappDisplay: "+92 303 5559124",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@elarisnaturals.com",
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
