"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Film,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  SkipForward,
  X,
} from "lucide-react";
import { getProductProcessStory } from "@/data/processStories";
import type { Product } from "@/types/store";

function getKenBurnsTransform(
  motion: "zoom-in" | "pan-right" | "pan-left" | "zoom-out",
  pct: number
): string {
  const t = Math.min(1, Math.max(0, pct));
  switch (motion) {
    case "zoom-in":
      return `scale(${(1.0 + t * 0.1).toFixed(4)}) translate3d(0, 0, 0)`;
    case "zoom-out":
      return `scale(${(1.1 - t * 0.08).toFixed(4)}) translate3d(0, 0, 0)`;
    case "pan-right":
      return `scale(1.1) translate3d(${(-2.5 + t * 5).toFixed(2)}%, 0, 0)`;
    case "pan-left":
      return `scale(1.1) translate3d(${(2.5 - t * 5).toFixed(2)}%, 0, 0)`;
  }
}

export function ProductProcessVideo({ product }: { product: Product }) {
  const story = getProductProcessStory(product);
  const scenes = story.scenes;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  // Auto-pause when scrolled completely out of view, resume when visible
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset when switching products
  useEffect(() => {
    setActiveIdx(0);
    setSceneProgress(0);
    setIsPlaying(true);
  }, [product.slug]);

  // Smooth 60fps playback timer across scenes
  useEffect(() => {
    if (!isPlaying || (!inView && !fullscreen)) return;
    if (product.processVideoUrl || product.youtubeId) return;

    const duration = scenes[activeIdx]?.durationMs || 4500;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      setSceneProgress((prev) => {
        const next = prev + dt / duration;
        if (next >= 1) {
          setActiveIdx((i) => (i + 1) % scenes.length);
          return 0;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    isPlaying,
    inView,
    fullscreen,
    activeIdx,
    scenes,
    product.processVideoUrl,
    product.youtubeId,
  ]);

  const currentScene = scenes[activeIdx] || scenes[0];
  const totalSeconds = Math.round(
    scenes.reduce((sum, s) => sum + s.durationMs, 0) / 1000
  );
  const elapsedSeconds = Math.min(
    totalSeconds,
    Math.round(
      (scenes
        .slice(0, activeIdx)
        .reduce((sum, s) => sum + s.durationMs, 0) +
        sceneProgress * currentScene.durationMs) /
        1000
    )
  );

  const fmtTime = (sec: number) =>
    `0:${sec < 10 ? `0${sec}` : sec}`;

  const jumpToScene = (idx: number) => {
    setActiveIdx(idx);
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const renderPlayerBody = (isModal = false) => {
    // Support real MP4 if attached to product
    if (product.processVideoUrl) {
      return (
        <div className="relative aspect-video w-full bg-black rounded-2xl overflow-hidden border-2 border-brand-gold/50 shadow-2xl">
          <video
            src={product.processVideoUrl}
            poster={scenes[0]?.image}
            controls
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      );
    }

    // Support YouTube embed if attached to product
    if (product.youtubeId) {
      return (
        <div className="relative aspect-video w-full bg-black rounded-2xl overflow-hidden border-2 border-brand-gold/50 shadow-2xl">
          <iframe
            src={`https://www.youtube.com/embed/${product.youtubeId}?rel=0`}
            title={story.headline}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      );
    }

    return (
      <div
        className={`relative aspect-video w-full bg-brand-emerald-dark overflow-hidden border-2 border-brand-gold/60 shadow-2xl select-none ${
          isModal ? "rounded-2xl" : "rounded-2xl"
        }`}
      >
        {/* Crossfading Ken Burns Documentary Scenes */}
        {scenes.map((scene, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={scene.stepNumber}
              aria-hidden={!isActive}
              className="absolute inset-0 transition-opacity duration-700 ease-in-out"
              style={{
                opacity: isActive ? 1 : 0,
                zIndex: isActive ? 2 : 1,
              }}
            >
              <img
                src={scene.image}
                alt={`${scene.title} — ${scene.subtitle}`}
                className="w-full h-full object-cover will-change-transform"
                style={{
                  transform: isActive
                    ? getKenBurnsTransform(scene.motion, sceneProgress)
                    : "scale(1.03)",
                }}
              />
              {/* Cinema Vignette & Bottom Readability Scrim */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,22,9,0.52) 0%, rgba(6,22,9,0.08) 32%, rgba(6,22,9,0.22) 60%, rgba(6,22,9,0.92) 100%)",
                }}
              />
            </div>
          );
        })}

        {/* Top Bar: Film Badge & Purity Pill */}
        <div className="absolute top-3.5 left-4 right-4 z-20 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-brand-gold/50 text-brand-gold-light text-[10px] sm:text-xs font-bold uppercase tracking-widest">
            <span
              className={`w-2 h-2 rounded-full ${
                isPlaying ? "bg-red-500 animate-pulse" : "bg-brand-gold"
              }`}
            />
            Step {currentScene.stepNumber} / 0{scenes.length} •{" "}
            {currentScene.subtitle}
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-emerald/80 backdrop-blur-md border border-brand-gold/40 text-brand-cream text-[10px] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
            100% Pure Elaris Process
          </div>
        </div>

        {/* Center Click-to-Pause / Play Overlay */}
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? "Pause process film" : "Play process film"}
          className="absolute inset-0 z-10 flex items-center justify-center group"
        >
          <span
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/55 backdrop-blur-md border-2 border-brand-gold text-brand-gold-light flex items-center justify-center shadow-2xl transition-all duration-300 ${
              isPlaying
                ? "opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100"
                : "opacity-100 scale-100"
            }`}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-0.5" />
            )}
          </span>
        </button>

        {/* Bottom Caption + Video Timeline & Controls */}
        <div className="absolute bottom-0 inset-x-0 z-20 p-4 sm:p-6 space-y-3">
          <div className="max-w-2xl">
            <h3 className="font-serif text-lg sm:text-2xl font-bold text-white leading-tight drop-shadow">
              {currentScene.stepNumber}. {currentScene.title}
            </h3>
            <p className="text-xs sm:text-sm text-brand-cream/90 mt-1 leading-relaxed line-clamp-2 sm:line-clamp-none">
              {currentScene.caption}
            </p>
          </div>

          {/* 4-Chapter Segmented Progress Bar */}
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            {scenes.map((s, idx) => {
              const fillPct =
                idx < activeIdx
                  ? 100
                  : idx === activeIdx
                  ? Math.round(sceneProgress * 100)
                  : 0;
              return (
                <button
                  key={s.stepNumber}
                  type="button"
                  onClick={() => jumpToScene(idx)}
                  aria-label={`Jump to ${s.title}`}
                  className="group py-1.5 text-left"
                >
                  <div className="h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
                    <div
                      className="h-full bg-brand-gold transition-[width] duration-75"
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Player Controls Row */}
          <div className="flex items-center justify-between text-xs text-brand-cream/90">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-brand-gold hover:text-brand-emerald-dark font-bold transition"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Play
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => jumpToScene((activeIdx + 1) % scenes.length)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/25 transition"
                aria-label="Next step"
                title="Next step"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => jumpToScene(0)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/25 transition"
                aria-label="Replay from start"
                title="Replay from start"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-[11px] text-brand-gold-light">
                {fmtTime(elapsedSeconds)} / {fmtTime(totalSeconds)}
              </span>
            </div>

            {!isModal && (
              <button
                type="button"
                onClick={() => setFullscreen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/25 text-[11px] font-semibold transition"
                aria-label="Watch in theater mode"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Full View</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={containerRef}
      className="mt-14 rounded-3xl bg-brand-surface border border-brand-gold/40 p-5 sm:p-8 shadow-sm"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-gold-dark flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5 text-brand-emerald" />
            {story.eyebrow}
          </p>
          <h2 className="font-serif text-xl sm:text-3xl font-bold text-brand-emerald mt-1">
            {story.headline}
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-1.5 max-w-2xl">
            {story.summary}
          </p>
        </div>
      </div>

      {/* Main 16:9 Cinema Process Player */}
      {renderPlayerBody(false)}

      {/* 4-Step Interactive Chapter Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-5">
        {scenes.map((scene, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={scene.stepNumber}
              type="button"
              onClick={() => jumpToScene(idx)}
              className={`text-left rounded-xl overflow-hidden border transition-all duration-300 bg-white ${
                active
                  ? "border-brand-emerald ring-2 ring-brand-gold/70 shadow-md -translate-y-0.5"
                  : "border-brand-border hover:border-brand-gold opacity-85 hover:opacity-100"
              }`}
            >
              <div className="relative aspect-video overflow-hidden bg-brand-emerald-dark/10">
                <img
                  src={scene.image}
                  alt={scene.title}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    active
                      ? "bg-brand-gold text-brand-emerald-dark"
                      : "bg-black/65 text-white"
                  }`}
                >
                  Step {scene.stepNumber}
                </span>
              </div>
              <div className="p-3">
                <p className="text-xs font-bold text-brand-ink line-clamp-1">
                  {scene.title}
                </p>
                <p className="text-[11px] text-brand-muted line-clamp-1 mt-0.5">
                  {scene.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Theater Modal */}
      {fullscreen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            aria-label="Close full view"
            className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/15 hover:bg-brand-gold hover:text-brand-emerald-dark text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-full max-w-5xl">{renderPlayerBody(true)}</div>
        </div>
      )}
    </section>
  );
}
