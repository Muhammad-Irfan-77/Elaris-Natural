import React from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppOrderUrl, STORE_CONFIG } from "@/lib/format";

export function Footer() {
  const whatsappUrl = buildWhatsAppOrderUrl(
    `Assalam-o-Alaikum! I have a question about ${STORE_CONFIG.name} products.`
  );

  return (
    <>
      <footer className="bg-brand-emerald-dark text-brand-cream mt-16 relative">
        <div className="h-1 w-full bg-gradient-to-r from-brand-emerald via-brand-gold-light to-brand-emerald" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link
              href="/"
              className="inline-block bg-white rounded-xl px-3.5 py-2 shadow-lg border border-brand-gold/60 mb-4"
            >
              <img
                src="/images/elaris-logo.jpg"
                alt="Elaris Naturals"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-xs leading-relaxed text-brand-cream/85">
              100% pure Honey, Bilona Desi Ghee, Dry Fruits, Madina Dates, Seeds,
              Organic Foods (Shakkar, Gurr, Chakki Atta, Cold-Pressed Oils), and
              Family Gift Hampers delivered safely across Pakistan.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-gold-light mb-4">
              Shop Categories
            </h3>
            <ul className="space-y-2.5 text-xs text-brand-cream/85">
              <li>
                <Link href="/collections/all" className="hover:text-brand-gold-light transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/collections/honey" className="hover:text-brand-gold-light transition">
                  Honey (Sidr, Acacia, Robinia, Nuts)
                </Link>
              </li>
              <li>
                <Link href="/collections/desi-ghee" className="hover:text-brand-gold-light transition">
                  Bilona Desi Ghee (Cow &amp; Buffalo)
                </Link>
              </li>
              <li>
                <Link href="/collections/dry-fruits" className="hover:text-brand-gold-light transition">
                  Dry Fruits (Badam, Akhrot, Kaju, Pista)
                </Link>
              </li>
              <li>
                <Link href="/collections/dates" className="hover:text-brand-gold-light transition">
                  Dates (Ajwa, Mabroom &amp; Mazafati)
                </Link>
              </li>
              <li>
                <Link href="/collections/organic-foods" className="hover:text-brand-gold-light transition">
                  Organic Foods &amp; Seeds
                </Link>
              </li>
              <li>
                <Link href="/collections/family-packages" className="hover:text-brand-gold-light transition">
                  Family Packages &amp; Duo Plan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-gold-light mb-4">
              Customer Service
            </h3>
            <ul className="space-y-2.5 text-xs text-brand-cream/85">
              <li>
                <Link href="/pages/about-us" className="hover:text-brand-gold-light transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pages/wholesale" className="hover:text-brand-gold-light transition">
                  Retail &amp; Wholesale Inquiries
                </Link>
              </li>
              <li>
                <Link href="/pages/track-order" className="hover:text-brand-gold-light transition">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/pages/shipping-policy" className="hover:text-brand-gold-light transition">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/pages/return-policy" className="hover:text-brand-gold-light transition">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/pages/privacy-policy" className="hover:text-brand-gold-light transition">
                  Privacy Policy &amp; Terms
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-brand-gold-light transition">
                  Owner Inventory Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-gold-light mb-4">
              Contact &amp; Orders
            </h3>
            <ul className="space-y-3 text-xs text-brand-cream/85">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-gold-light shrink-0 mt-0.5" />
                <span>WhatsApp / Call: {STORE_CONFIG.supportPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-gold-light shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.supportEmail}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-gold-light shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.address}</span>
              </li>
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 gold-btn px-5 py-2.5 rounded-full text-xs font-bold transition"
            >
              <MessageCircle className="w-4 h-4" />
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-brand-gold/20 bg-black/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-cream/75">
            <p>
              &copy; {new Date().getFullYear()} {STORE_CONFIG.name}. Pure •
              Natural • Goodness.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-brand-gold/30 text-[11px] font-medium">
                Cash on Delivery
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-brand-gold/30 text-[11px] font-medium">
                Bank Transfer
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-brand-gold/30 text-[11px] font-medium">
                Cards / JazzCash / Easypaisa
              </span>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb857] text-white border-2 border-white px-4 py-3 rounded-full shadow-2xl font-bold text-xs transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>
    </>
  );
}
