import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Leaf,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { HONEY_STORY_IMAGE } from "@/data/catalog";
import { buildWhatsAppOrderUrl, STORE_CONFIG } from "@/lib/format";
import { getCategories, getProducts } from "@/lib/woocommerce";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, allProducts] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);

  const mainCategories = categories;
  const honeyAndGhee = allProducts.filter(
    (p) => p.categorySlug === "honey" || p.categorySlug === "desi-ghee"
  );
  const dryFruitsAndDates = allProducts.filter(
    (p) => p.categorySlug === "dry-fruits" || p.categorySlug === "dates"
  );
  const organicAndSeeds = allProducts.filter(
    (p) => p.categorySlug === "organic-foods" || p.categorySlug === "seeds"
  );
  const packagesAndDeals = allProducts.filter(
    (p) => p.categorySlug === "family-packages" || p.categorySlug === "duo-plan"
  );

  const whatsappUrl = buildWhatsAppOrderUrl(
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! I would like to place an order.`
  );

  return (
    <div>
      {/* Panoramic Outdoor Farm-to-Table Hero Banner */}
      <section className="relative overflow-hidden bg-brand-ivory border-b-4 border-brand-gold">
        {/* Desktop Full-Bleed Panoramic Image (visible behind text too!) */}
        <div className="hidden md:block absolute inset-0">
          <img
            src="/images/elaris-hero-banner.jpg"
            alt="Elaris Naturals — Pure Cow Desi Ghee, Karak Sidr Honey, Brown Sugar & Organic Gur"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(253,250,242,0.52) 0%, rgba(253,250,242,0.28) 36%, rgba(253,250,242,0.05) 54%, rgba(253,250,242,0) 70%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-24 lg:py-28 relative z-10">
          <div className="max-w-md space-y-5">
            <p className="text-[11px] font-bold tracking-[0.26em] uppercase text-brand-emerald">
              Elaris Naturals • Pakistan
            </p>

            <h1
              className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] text-brand-emerald-dark"
              style={{ textShadow: "0 2px 18px rgba(255, 255, 255, 0.9)" }}
            >
              Honest Purity{" "}
              <span className="block text-brand-gold-dark">
                for Your Table
              </span>
            </h1>

            <p
              className="text-sm sm:text-base text-brand-emerald-dark/90 leading-relaxed font-medium"
              style={{ textShadow: "0 1px 12px rgba(255, 255, 255, 0.9)" }}
            >
              Small-batch Honey, Bilona Desi Ghee, Dry Fruits, Madina Dates,
              Seeds &amp; Organic Pantry Essentials.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/collections/all"
                className="inline-flex items-center gap-2 bg-brand-emerald hover:bg-brand-emerald-dark text-brand-cream border border-brand-gold/70 font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-lg transition"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 text-brand-gold-light" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/90 hover:bg-white border-2 border-brand-emerald text-brand-emerald font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                WhatsApp Order
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Full Image View (shows all 4 products clearly without cropping) */}
        <div className="md:hidden px-4 pb-6">
          <div className="rounded-2xl overflow-hidden border-2 border-brand-gold/60 shadow-lg">
            <img
              src="/images/elaris-hero-banner.jpg"
              alt="Elaris Naturals — Pure Cow Desi Ghee, Karak Sidr Honey, Brown Sugar & Organic Gur"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Gold-Accented Trust Features Strip */}
      <section className="border-b border-brand-border bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: "100% Pure & Lab Tested",
              sub: "Zero preservatives or mixing",
            },
            {
              icon: Truck,
              title: "Fast COD Delivery",
              sub: "2–4 working days nationwide",
            },
            {
              icon: RotateCcw,
              title: "7 Days Easy Return",
              sub: "Full purity guarantee",
            },
            {
              icon: Award,
              title: "Retail & Wholesale",
              sub: "Packs for homes & stores",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-brand-emerald text-brand-gold-light border border-brand-gold/60 flex items-center justify-center shrink-0 shadow-sm">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-brand-ink">
                  {item.title}
                </p>
                <p className="text-[11px] text-brand-muted">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8 Store Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold-dark flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-brand-green" />
              Pure Pakistani Pantry
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald mt-1">
              Shop By Category
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-brand-emerald to-brand-gold rounded-full mt-2" />
          </div>
          <Link
            href="/collections/all"
            className="text-xs font-bold uppercase tracking-wider text-brand-emerald hover:text-brand-gold-dark transition"
          >
            View All Products &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {mainCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden border border-brand-border hover:border-brand-gold bg-white shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-square overflow-hidden bg-brand-surface">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 border-t border-brand-border/70">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif font-bold text-sm sm:text-lg text-brand-emerald group-hover:text-brand-gold-dark transition">
                    {cat.name}
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-brand-surface border border-brand-gold/40 text-[10px] sm:text-[11px] font-bold text-brand-emerald group-hover:bg-brand-emerald group-hover:text-brand-gold-light transition shrink-0">
                    Shop &rarr;
                  </span>
                </div>
                <p className="text-xs text-brand-muted mt-1.5 line-clamp-2 hidden sm:block">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Honey & Desi Ghee Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 border-b border-brand-border pb-4 gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold-dark">
              Sidr, Acacia, Robinia, Nuts Honey &amp; Bilona Ghee
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald mt-0.5">
              Pure Honey &amp; Desi Ghee
            </h2>
          </div>
          <Link
            href="/collections/honey"
            className="text-xs font-bold uppercase tracking-wider text-brand-emerald hover:text-brand-gold-dark shrink-0"
          >
            View All &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {honeyAndGhee.flatMap((product) =>
            product.variants.map((variant) => (
              <ProductCard
                key={`${product.id}-${variant.id}`}
                product={product}
                variant={variant}
              />
            ))
          )}
        </div>
      </section>

      {/* Dry Fruits & Dates Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 border-b border-brand-border pb-4 gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold-dark">
              Badam, Akhrot, Kaju, Irani Pista &amp; Saudi Dates
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald mt-0.5">
              Dry Fruits &amp; Premium Dates
            </h2>
          </div>
          <Link
            href="/collections/dry-fruits"
            className="text-xs font-bold uppercase tracking-wider text-brand-emerald hover:text-brand-gold-dark shrink-0"
          >
            View All &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {dryFruitsAndDates.flatMap((product) =>
            product.variants.map((variant) => (
              <ProductCard
                key={`${product.id}-${variant.id}`}
                product={product}
                variant={variant}
              />
            ))
          )}
        </div>
      </section>

      {/* Organic Foods & Seeds Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 border-b border-brand-border pb-4 gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold-dark">
              Shakkar, Gurr, Chakki Atta, Pure Oils &amp; Superfood Seeds
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald mt-0.5">
              Organic Foods &amp; Seeds
            </h2>
          </div>
          <Link
            href="/collections/organic-foods"
            className="text-xs font-bold uppercase tracking-wider text-brand-emerald hover:text-brand-gold-dark shrink-0"
          >
            View All &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {organicAndSeeds.flatMap((product) =>
            product.variants.map((variant) => (
              <ProductCard
                key={`${product.id}-${variant.id}`}
                product={product}
                variant={variant}
              />
            ))
          )}
        </div>
      </section>

      {/* Family Packages & Duo Plans */}
      {packagesAndDeals.length > 0 && (
        <section className="bg-brand-surface border-y border-brand-gold/30 py-14 my-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-dark">
                  Curated Gift Boxes &amp; Value Hampers
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-emerald mt-0.5">
                  Family Packages &amp; Duo Plans
                </h2>
              </div>
              <Link
                href="/collections/family-packages"
                className="text-xs font-bold uppercase tracking-wider text-brand-emerald hover:text-brand-gold-dark"
              >
                All Packages &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {packagesAndDeals.flatMap((product) =>
                product.variants.map((variant) => (
                  <ProductCard
                    key={`${product.id}-${variant.id}`}
                    product={product}
                    variant={variant}
                  />
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {/* Elaris Purity Promise & Customer Love */}
      <section className="bg-brand-emerald text-brand-cream py-14 my-6 border-y-2 border-brand-gold/60 honeycomb-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold-light">
              The Elaris Purity Promise
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-2">
              Why Families Across Pakistan Trust{" "}
              <span className="gold-gradient-text">Elaris Naturals</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Dr. Ayesha S. — Lahore",
                product: "Karak Sidr Honey",
                quote:
                  "Thick, rich Beri aroma and completely pure. We switched our whole household to Elaris Honey.",
              },
              {
                name: "Muhammad Rizwan — Islamabad",
                product: "Bilona Cow Desi Ghee",
                quote:
                  "True danedar texture just like homemade village ghee, and the leakproof glass jar arrived safely.",
              },
              {
                name: "Sadia Tariq — Karachi",
                product: "Desi Shakkar & Organic Gur",
                quote:
                  "Zero grit or chemical taste. Our evening chai with Elaris Shakkar tastes completely different!",
              },
            ].map((rev) => (
              <div
                key={rev.name}
                className="rounded-2xl bg-brand-emerald-dark/80 border border-brand-gold/40 p-6 space-y-3 shadow-lg"
              >
                <div className="flex items-center gap-1 text-brand-gold-light">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-brand-cream/90 leading-relaxed italic">
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div className="pt-2 border-t border-white/10">
                  <p className="text-xs font-bold text-white">{rev.name}</p>
                  <p className="text-[11px] text-brand-gold-light">
                    Verified Buyer • {rev.product}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale & Purity Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="rounded-3xl overflow-hidden bg-brand-emerald-dark bg-gradient-to-br from-brand-emerald-dark via-brand-emerald to-brand-emerald-mid text-brand-cream grid grid-cols-1 lg:grid-cols-12 items-center border-2 border-brand-gold shadow-2xl">
          <div className="lg:col-span-5 h-72 sm:h-96 lg:h-full overflow-hidden">
            <img
              src={HONEY_STORY_IMAGE}
              alt="Elaris Naturals Karak Sidr Honey Retail and Wholesale"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-black/25 border border-brand-gold/50 text-xs font-bold uppercase tracking-widest text-brand-gold-light">
              Retail &amp; Wholesale Supply
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white leading-snug">
              Bulk Orders for{" "}
              <span className="gold-gradient-text">
                Pure Honey, Desi Ghee, Shakkar &amp; Gur
              </span>
            </h2>
            <p className="text-sm text-brand-cream/85 leading-relaxed">
              We supply fresh farm batches to households, organic marts,
              restaurants, and corporate gift hampers across Pakistan. Message
              us directly on WhatsApp for wholesale pricing.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href="/pages/wholesale"
                className="gold-btn font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition"
              >
                Wholesale Inquiry
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-brand-gold/60 text-white font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-white/10 transition"
              >
                WhatsApp: {STORE_CONFIG.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
