"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppOrderUrl, STORE_CONFIG } from "@/lib/format";

interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  theme: "light" | "dark";
  objectPos: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "farm-purity",
    eyebrow: "ELARIS NATURALS • PAKISTAN",
    titleLine1: "Honest Purity",
    titleLine2: "for Your Table",
    subtitle:
      "Small-batch Bilona Desi Ghee, Karak Sidr Honey, Dry Fruits, Madina Dates & Organic Pantry Essentials.",
    ctaLabel: "Shop Collection",
    ctaHref: "/collections/all",
    image: "/images/elaris-hero-banner.jpg",
    theme: "light",
    objectPos: "object-center",
  },
  {
    id: "bilona-ghee",
    eyebrow: "TRADITIONAL BILONA METHOD",
    titleLine1: "100% Pure Cow",
    titleLine2: "& Buffalo Desi Ghee",
    subtitle:
      "Hand-churned curd makhan slow-simmered on low flame — rich danedar aroma with zero preservatives.",
    ctaLabel: "Shop Desi Ghee",
    ctaHref: "/collections/desi-ghee",
    image: "/images/products/05-cow-desi-ghee.webp",
    theme: "dark",
    objectPos: "object-center",
  },
  {
    id: "dry-fruits-dates",
    eyebrow: "HANDPICKED HARVEST",
    titleLine1: "Madina Ajwa Dates",
    titleLine2: "& Premium Dry Fruits",
    subtitle:
      "Fresh-crop American Almonds, Akhrot, Irani Pista, Roasted Kaju & authentic Saudi Khajoor gift boxes.",
    ctaLabel: "Explore Dry Fruits",
    ctaHref: "/collections/dry-fruits",
    image: "/images/products/mixed-dry-fruits.webp",
    theme: "dark",
    objectPos: "object-center",
  },
];

export function CinematicScrollHero() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId = 0;
    let current = 0;
    let target = 0;

    const onScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      target = Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (Math.abs(target - current) > 0.0005) {
        current += (target - current) * 0.1;
        setProgress(current);
      }
    };

    const onPointer = (e: PointerEvent) => {
      setPointer({
        x: (e.clientX / window.innerWidth - 0.5) * 14,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
      });
    };

    onScroll();
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  const totalSlides = HERO_SLIDES.length;
  const scaled = progress * (totalSlides - 1);
  const activeIndex = Math.min(totalSlides - 1, Math.round(scaled));
  const activeSlide = HERO_SLIDES[activeIndex];

  const whatsappUrl = buildWhatsAppOrderUrl(
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! I would like to place an order.`
  );

  const jumpToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const dest = el.offsetTop + (idx / (totalSlides - 1)) * scrollable;
    window.scrollTo({ top: dest, behavior: "smooth" });
  };

  return (
    <section
      ref={trackRef}
      className="relative h-[240vh] bg-brand-emerald-dark border-b-4 border-brand-gold"
    >
      {/* Single Sticky Full-Viewport Real-Photo Cinematic Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        {/* Stacked High-Resolution Real Photographs with Smooth Scroll Crossfade + Depth Zoom */}
        {HERO_SLIDES.map((slide, idx) => {
          const distance = Math.abs(scaled - idx);
          const opacity = Math.max(0, 1 - distance * 1.35);
          const zoom = 1.03 + (scaled - idx) * 0.09;
          const clampedZoom = Math.min(1.16, Math.max(1.0, zoom));

          return (
            <div
              key={slide.id}
              aria-hidden={idx !== activeIndex}
              className="absolute inset-0 will-change-transform"
              style={{
                opacity,
                transform: `scale(${clampedZoom}) translate3d(${-pointer.x * 0.5}px, ${-pointer.y * 0.5}px, 0)`,
                transition: "opacity 120ms linear",
              }}
            >
              <img
                src={slide.image}
                alt={`${slide.titleLine1} ${slide.titleLine2}`}
                className={`w-full h-full object-cover ${slide.objectPos}`}
              />
              {/* Subtle Readability Gradient — Keeps Image Fully Visible Behind Text */}
              {slide.theme === "light" ? (
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(253,250,242,0.58) 0%, rgba(253,250,242,0.26) 38%, rgba(253,250,242,0.04) 58%, rgba(253,250,242,0) 75%)",
                  }}
                />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(8,28,11,0.82) 0%, rgba(12,42,16,0.52) 44%, rgba(8,28,11,0.16) 72%, rgba(8,28,11,0.08) 100%)",
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Foreground Clean Editorial Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-20">
          <div className="max-w-lg space-y-5">
            <p
              className={`text-[11px] font-bold tracking-[0.26em] uppercase transition-colors duration-300 ${
                activeSlide.theme === "light"
                  ? "text-brand-emerald"
                  : "text-brand-gold-light"
              }`}
            >
              {activeSlide.eyebrow}
            </p>

            <h1
              className={`font-serif text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.06] transition-colors duration-300 ${
                activeSlide.theme === "light"
                  ? "text-brand-emerald-dark"
                  : "text-white"
              }`}
              style={
                activeSlide.theme === "light"
                  ? { textShadow: "0 2px 18px rgba(255,255,255,0.9)" }
                  : { textShadow: "0 4px 24px rgba(0,0,0,0.45)" }
              }
            >
              {activeSlide.titleLine1}{" "}
              <span
                className={`block ${
                  activeSlide.theme === "light"
                    ? "text-brand-gold-dark"
                    : "gold-gradient-text"
                }`}
              >
                {activeSlide.titleLine2}
              </span>
            </h1>

            <p
              className={`text-sm sm:text-base leading-relaxed font-medium max-w-md transition-colors duration-300 ${
                activeSlide.theme === "light"
                  ? "text-brand-emerald-dark/90"
                  : "text-brand-cream/90"
              }`}
              style={
                activeSlide.theme === "light"
                  ? { textShadow: "0 1px 12px rgba(255,255,255,0.9)" }
                  : undefined
              }
            >
              {activeSlide.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={activeSlide.ctaHref}
                className={
                  activeSlide.theme === "light"
                    ? "inline-flex items-center gap-2 bg-brand-emerald hover:bg-brand-emerald-dark text-brand-cream border border-brand-gold/70 font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-lg transition"
                    : "gold-btn inline-flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full transition"
                }
              >
                {activeSlide.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  activeSlide.theme === "light"
                    ? "inline-flex items-center gap-2 bg-white/90 hover:bg-white border-2 border-brand-emerald text-brand-emerald font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition"
                    : "inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-brand-gold/60 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full transition"
                }
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                WhatsApp Order
              </a>
            </div>
          </div>
        </div>

        {/* Right-Edge Slide Navigation Dots */}
        <div className="hidden md:flex flex-col items-center gap-3 absolute right-6 top-1/2 -translate-y-1/2 z-30">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => jumpToSlide(idx)}
              aria-label={`View ${s.titleLine1}`}
              className={`transition-all rounded-full border ${
                idx === activeIndex
                  ? "w-3 h-9 bg-brand-gold border-brand-emerald shadow-md"
                  : "w-2.5 h-2.5 bg-white/50 border-brand-emerald/40 hover:bg-brand-gold"
              }`}
            />
          ))}
        </div>

        {/* Bottom Scroll Cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5">
          <span
            className={`text-[10px] font-bold uppercase tracking-[0.26em] flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-sm ${
              activeSlide.theme === "light"
                ? "bg-white/70 text-brand-emerald"
                : "bg-black/35 text-brand-gold-light"
            }`}
          >
            {progress < 0.9 ? (
              <>
                Scroll
                <ArrowDown className="w-3 h-3 animate-bounce" />
              </>
            ) : (
              "Explore Products Below"
            )}
          </span>
          <div className="w-32 h-1 rounded-full bg-black/20 overflow-hidden">
            <div
              className="h-full bg-brand-gold transition-all duration-100"
              style={{ width: `${Math.max(10, Math.round(progress * 100))}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
