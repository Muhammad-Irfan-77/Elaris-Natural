"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { getProductProcessStory } from "@/data/processStories";
import { formatPKR } from "@/lib/format";
import type { Product } from "@/types/store";

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function segmentProgress(p: number, start: number, end: number): number {
  return clamp01((p - start) / Math.max(0.0001, end - start));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

export function AppleProductScrollStory({
  product,
  onSkipToBuy,
  onComplete,
}: {
  product: Product;
  onSkipToBuy: () => void;
  onComplete?: () => void;
}) {
  const story = getProductProcessStory(product);
  const scenes = story.scenes;

  const trackRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const [p, setP] = useState(0);

  // Reset scroll progress when navigating to a different product
  useEffect(() => {
    setP(0);
    completedRef.current = false;
  }, [product.slug]);

  // Mark as watched once customer scrolls through to the final assembled product
  useEffect(() => {
    if (p >= 0.88 && !completedRef.current) {
      completedRef.current = true;
      onComplete?.();
    }
  }, [p, onComplete]);

  // Butter-smooth 60fps scroll tracking with inertia lerp (Apple-style)
  useEffect(() => {
    let rafId = 0;
    let current = 0;
    let target = 0;

    const updateTarget = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      target = clamp01(-rect.top / scrollable);
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (Math.abs(target - current) > 0.0004) {
        current += (target - current) * 0.12;
        setP(current);

        // If a real MP4 video is attached, scrub it frame-by-frame with scroll
        const vid = videoRef.current;
        if (vid && vid.duration && Number.isFinite(vid.duration)) {
          vid.currentTime = current * vid.duration;
        }
      }
    };

    updateTarget();
    tick();
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
    };
  }, [product.slug]);

  // Continuous scroll-linked phase math (0.00 -> 1.00)
  const s1Zoom = 1.02 + segmentProgress(p, 0, 0.36) * 0.15;
  const s2Reveal = easeOutCubic(segmentProgress(p, 0.22, 0.42));
  const s2Zoom = 1.13 - segmentProgress(p, 0.22, 0.62) * 0.09;
  const s3Reveal = easeOutCubic(segmentProgress(p, 0.48, 0.66));
  const s3Zoom = 1.02 + segmentProgress(p, 0.48, 0.84) * 0.13;
  const s4Reveal = easeOutCubic(segmentProgress(p, 0.7, 0.92));

  // Final assembled product jar 3D rise & lock-in
  const jarScale = 0.74 + s4Reveal * 0.26;
  const jarRotateX = (1 - s4Reveal) * 16;
  const jarTranslateY = (1 - s4Reveal) * 60;
  const calloutLeftX = (1 - s4Reveal) * -60;
  const calloutRightX = (1 - s4Reveal) * 60;

  const activeChapter =
    p < 0.28 ? 0 : p < 0.54 ? 1 : p < 0.76 ? 2 : 3;
  const activeScene = scenes[activeChapter] || scenes[0];

  const jumpToChapter = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const targets = [0.02, 0.38, 0.64, 0.96];
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: el.offsetTop + targets[idx] * scrollable,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={trackRef}
      className="relative h-[280vh] sm:h-[310vh] lg:h-[340vh] bg-[#071a0a] border-b-4 border-brand-gold"
    >
      {/* Full-Viewport Sticky Apple-Style Assembly Stage (100dvh safe for mobile browsers) */}
      <div className="sticky top-0 h-[100dvh] min-h-[540px] w-full overflow-hidden flex flex-col justify-between">
        {/* Optional Real Scroll-Scrubbed MP4 Video Mode */}
        {product.processVideoUrl ? (
          <video
            ref={videoRef}
            src={product.processVideoUrl}
            poster={scenes[0]?.image}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <>
            {/* LAYER 1: Origin Scene (Cow in Green Pasture / Wild Apiary / Palm Oasis) */}
            <div
              className="absolute inset-0 will-change-transform"
              style={{ transform: `scale(${s1Zoom.toFixed(4)})` }}
            >
              <img
                src={scenes[0].image}
                alt={scenes[0].title}
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,20,9,0.58) 0%, rgba(6,20,9,0.18) 42%, rgba(6,20,9,0.88) 100%)",
                }}
              />
            </div>

            {/* LAYER 2: Craft Scene (Smooth Circular Iris Reveal Expanding with Scroll) */}
            <div
              className="absolute inset-0 will-change-transform"
              style={{
                clipPath: `circle(${(s2Reveal * 90).toFixed(2)}% at 50% 50%)`,
                transform: `scale(${s2Zoom.toFixed(4)})`,
              }}
            >
              <img
                src={scenes[1].image}
                alt={scenes[1].title}
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,20,9,0.55) 0%, rgba(6,20,9,0.16) 42%, rgba(6,20,9,0.88) 100%)",
                }}
              />
            </div>

            {/* LAYER 3: Transformation Scene (Smooth Vertical Curtain Morph with Scroll) */}
            <div
              className="absolute inset-0 will-change-transform"
              style={{
                clipPath: `inset(${((1 - s3Reveal) * 100).toFixed(2)}% 0% 0% 0%)`,
                transform: `scale(${s3Zoom.toFixed(4)})`,
              }}
            >
              <img
                src={scenes[2].image}
                alt={scenes[2].title}
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,20,9,0.56) 0%, rgba(6,20,9,0.2) 42%, rgba(6,20,9,0.9) 100%)",
                }}
              />
            </div>

            {/* LAYER 4: Luxury Emerald Studio Backdrop */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                opacity: s4Reveal,
                background:
                  "radial-gradient(circle at 50% 45%, rgba(212,160,36,0.24) 0%, rgba(12,44,17,0.92) 48%, rgba(5,18,8,0.98) 100%)",
              }}
            />
          </>
        )}

        {/* TOP BAR: Story Eyebrow + Skip to Order Button */}
        <div className="relative z-30 flex items-center justify-between gap-2 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-5">
          <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-brand-gold/50 text-brand-gold-light text-[9px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest truncate max-w-[62%]">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            <span className="truncate">{story.eyebrow}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              onComplete?.();
              onSkipToBuy();
            }}
            className="inline-flex items-center gap-1 px-3 sm:px-4 py-1.5 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-emerald-dark text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow-lg transition shrink-0"
          >
            Order Now
            <ArrowDown className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>

        {/* MIDDLE SAFE ZONE: Stage 4 Assembled Product Showcase (Responsive on Mobile, Tablet & Desktop) */}
        {!product.processVideoUrl && (
          <div
            className="relative z-20 flex-1 flex items-center justify-center px-4 sm:px-6 pointer-events-none"
            style={{
              opacity: s4Reveal,
              transform: `translate3d(0, ${jarTranslateY.toFixed(1)}px, 0)`,
            }}
          >
            <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-5 lg:gap-10">
              {/* Desktop Left Spec Callouts */}
              <div
                className="hidden lg:flex flex-col gap-3 w-64 will-change-transform"
                style={{
                  transform: `translate3d(${calloutLeftX.toFixed(1)}px, 0, 0)`,
                }}
              >
                {product.certifications.slice(0, 2).map((cert) => (
                  <div
                    key={cert}
                    className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-brand-gold/40 text-brand-cream"
                  >
                    <div className="flex items-center gap-2 text-brand-gold-light text-[10px] font-bold uppercase tracking-widest">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified Purity
                    </div>
                    <p className="text-xs font-semibold mt-1">{cert}</p>
                  </div>
                ))}
              </div>

              {/* Center 3D-Tilted Real Product Jar Image (Scales cleanly across 360px -> 4K) */}
              <div
                className="relative w-44 h-44 sm:w-60 sm:h-60 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-brand-gold shadow-[0_24px_70px_rgba(0,0,0,0.65)] bg-brand-emerald-dark will-change-transform pointer-events-auto"
                style={{
                  transform: `perspective(1200px) rotateX(${jarRotateX.toFixed(
                    2
                  )}deg) scale(${jarScale.toFixed(4)})`,
                }}
              >
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 sm:bottom-3 inset-x-2 sm:inset-x-3 px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-black/70 backdrop-blur-md border border-brand-gold/50 text-center">
                  <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-brand-gold-light">
                    Ready for Your Table
                  </p>
                  <p className="text-[11px] sm:text-xs font-extrabold text-white truncate">
                    Starting {formatPKR(product.price)}
                  </p>
                </div>
              </div>

              {/* Mobile / Tablet Compact Purity Pills */}
              <div className="flex lg:hidden flex-wrap items-center justify-center gap-2 max-w-md">
                {product.certifications.slice(0, 2).map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-brand-gold/40 text-brand-cream text-[10px] sm:text-xs font-semibold"
                  >
                    <ShieldCheck className="w-3 h-3 text-brand-gold-light shrink-0" />
                    {cert}
                  </span>
                ))}
              </div>

              {/* Desktop Right Benefit Callouts */}
              <div
                className="hidden lg:flex flex-col gap-3 w-64 will-change-transform"
                style={{
                  transform: `translate3d(${calloutRightX.toFixed(1)}px, 0, 0)`,
                }}
              >
                {product.benefits.slice(0, 2).map((b) => (
                  <div
                    key={b}
                    className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-brand-gold/40 text-brand-cream"
                  >
                    <div className="flex items-center gap-2 text-brand-gold-light text-[10px] font-bold uppercase tracking-widest">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Natural Benefit
                    </div>
                    <p className="text-xs font-medium mt-1 line-clamp-2">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM SAFE ZONE: Editorial Typography + 4-Stage Scroll Progress */}
        <div className="relative z-30 px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 space-y-3 sm:space-y-4">
          <div className="max-w-3xl mx-auto text-center pointer-events-none">
            <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.2em] sm:tracking-[0.26em] text-brand-gold-light drop-shadow">
              Stage {activeScene.stepNumber} of 0{scenes.length} •{" "}
              {activeScene.subtitle}
            </p>
            <h2 className="font-serif text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-1 leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
              {activeChapter === 3
                ? product.title.split("|")[0].trim()
                : activeScene.title}
            </h2>
            <p className="text-[11px] sm:text-sm md:text-base text-brand-cream/95 mt-1.5 max-w-xl mx-auto leading-relaxed line-clamp-2 sm:line-clamp-3 drop-shadow">
              {activeScene.caption}
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
              {scenes.map((scene, idx) => {
                const segStart = idx * 0.25;
                const segEnd = (idx + 1) * 0.25;
                const fill = Math.round(
                  segmentProgress(p, segStart, segEnd) * 100
                );
                const isCurrent = idx === activeChapter;
                return (
                  <button
                    key={scene.stepNumber}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    aria-label={`Jump to stage ${scene.stepNumber}: ${scene.title}`}
                    className="text-left group py-1"
                  >
                    <div className="h-1.5 sm:h-1 rounded-full bg-white/25 overflow-hidden">
                      <div
                        className="h-full bg-brand-gold transition-[width] duration-75"
                        style={{ width: `${fill}%` }}
                      />
                    </div>
                    <span
                      className={`hidden sm:block text-[10px] mt-1 truncate font-semibold transition ${
                        isCurrent
                          ? "text-brand-gold-light"
                          : "text-white/60 group-hover:text-white/95"
                      }`}
                    >
                      {scene.stepNumber}. {scene.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center">
              <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.22em] text-brand-gold-light/90 flex items-center gap-1.5">
                {p < 0.9 ? (
                  <>
                    Scroll Down to Watch Process
                    <ArrowDown className="w-3 h-3 animate-bounce" />
                  </>
                ) : (
                  "Keep Scrolling to Order Below ↓"
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
