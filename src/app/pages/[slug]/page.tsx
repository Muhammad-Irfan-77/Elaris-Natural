import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, PackageCheck, Phone } from "lucide-react";
import { buildWhatsAppOrderUrl, STORE_CONFIG } from "@/lib/format";

interface StaticPageInfo {
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}

const PAGES: Record<string, StaticPageInfo> = {
  "about-us": {
    title: "About Elaris Naturals",
    subtitle: "Pure • Natural • Goodness",
    sections: [
      {
        heading: "Our Mission",
        body: "Elaris Naturals brings 100% pure, unadulterated Pakistani pantry staples directly from trusted farms and apiaries to your kitchen. We focus strictly on four core essentials so quality never compromises: Karak Sidr & Forest Honey, Bilona Desi Ghee, Unrefined Brown Sugar (Shakkar), and Chemical-Free Organic Gur.",
      },
      {
        heading: "Zero Chemicals, Zero Blending",
        body: "Every batch of Desi Ghee is churned via the traditional Bilona curd method without creaming machines. Our Karak Sidr Honey is cold-extracted with zero sugar feeding, and our Brown Sugar and Gur are clarified naturally without sulfur or bleaching agents.",
      },
    ],
  },
  wholesale: {
    title: "Retail & Wholesale Supply",
    subtitle: "Bulk orders for organic stores, restaurants, and corporate gifting",
    sections: [
      {
        heading: "Bulk Pricing & Custom Packaging",
        body: "We supply wholesale quantities of Karak Sidr Honey, Acacia Honey, Cow & Buffalo Desi Ghee, Organic Brown Sugar (Shakkar), and Chemical-Free Gur across Pakistan with competitive tier rates.",
      },
      {
        heading: "How to Request a Wholesale Quote",
        body: `Message us directly on WhatsApp (${STORE_CONFIG.whatsappDisplay}) with your required product, quantity (e.g., 10 Kg / 25 Kg / 50 Kg+), and city for same-day wholesale quotation.`,
      },
    ],
  },
  contact: {
    title: "Contact Us",
    subtitle: "We respond quickly on WhatsApp and phone",
    sections: [
      {
        heading: "Customer Support",
        body: `Phone & WhatsApp: ${STORE_CONFIG.supportPhone} | Email: ${STORE_CONFIG.supportEmail}`,
      },
      {
        heading: "Dispatch Hub",
        body: STORE_CONFIG.address,
      },
    ],
  },
  "track-order": {
    title: "Track Your Order",
    subtitle: "Check dispatch status or message our support team",
    sections: [
      {
        heading: "Courier Tracking",
        body: "Once your order is booked via PostEx / TCS / Leopards, you receive a tracking number via SMS and WhatsApp. You can track directly on the courier portal or message our team with your Order ID.",
      },
    ],
  },
  "shipping-policy": {
    title: "Shipping Policy",
    subtitle: "Fast nationwide delivery across Pakistan",
    sections: [
      {
        heading: "Delivery Timeline & Charges",
        body: `Orders are dispatched within 24 hours and delivered in 2–4 working days across Pakistan. Orders above Rs. ${STORE_CONFIG.freeShippingThreshold.toLocaleString()} qualify for FREE shipping; orders below that carry a flat Rs. ${STORE_CONFIG.flatShippingFee} delivery fee.`,
      },
    ],
  },
  "return-policy": {
    title: "Return & Refund Policy",
    subtitle: "7 Days Easy Return & Purity Guarantee",
    sections: [
      {
        heading: "7-Day Return Window",
        body: "If you receive a damaged jar or are unsatisfied with product purity, contact us within 7 days of delivery on WhatsApp with your order number and photos for an immediate replacement or refund.",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy & Terms",
    subtitle: "Your personal details are used strictly for order fulfillment",
    sections: [
      {
        heading: "Data Privacy",
        body: "Your name, phone number, and delivery address are used only to process and deliver your order and share courier updates. We never sell or share customer data with unrelated third parties.",
      },
    ],
  },
};

export default async function StaticInfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();

  const waUrl = buildWhatsAppOrderUrl(
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! Regarding ${page.title}:`
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <Link
          href="/"
          className="text-xs font-semibold text-brand-emerald hover:underline"
        >
          &larr; Home
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-brand-ink uppercase tracking-wide mt-2">
          {page.title}
        </h1>
        <p className="text-sm text-brand-muted mt-1">{page.subtitle}</p>
      </div>

      <div className="space-y-4">
        {page.sections.map((sec) => (
          <div
            key={sec.heading}
            className="p-6 rounded-xl border border-brand-border bg-white space-y-2"
          >
            <h2 className="text-base font-bold text-brand-emerald">
              {sec.heading}
            </h2>
            <p className="text-sm text-brand-muted leading-relaxed">{sec.body}</p>
          </div>
        ))}
      </div>

      {slug === "track-order" && (
        <div className="p-6 rounded-xl bg-brand-surface border border-brand-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <PackageCheck className="w-8 h-8 text-brand-emerald" />
            <div>
              <p className="text-sm font-bold text-brand-ink">
                Need instant order status?
              </p>
              <p className="text-xs text-brand-muted">
                Send your Order # on WhatsApp for live courier tracking.
              </p>
            </div>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#25D366] text-white text-xs font-bold uppercase"
          >
            <MessageCircle className="w-4 h-4" />
            Track on WhatsApp
          </a>
        </div>
      )}

      <div className="p-5 rounded-xl bg-brand-emerald text-brand-cream flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-sm">
          <Phone className="w-5 h-5 text-brand-gold" />
          <span>Questions? Call or WhatsApp {STORE_CONFIG.supportPhone}</span>
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded bg-brand-gold text-brand-emerald-dark text-xs font-bold uppercase"
        >
          Chat Now
        </a>
      </div>
    </div>
  );
}
