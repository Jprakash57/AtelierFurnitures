"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_TILES, type RoomCategory } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { EASE_ARCHITECTURAL, SPRING_SNAPPY, SQUASH_TAP } from "@/lib/motion";

export function CategoryBento() {
  const { setActiveCategory } = useStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleSelectRoom = (category: RoomCategory | "All") => {
    setActiveCategory(category);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToSlide = (idx: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const child = container.children[idx] as HTMLElement | undefined;
    if (!child) return;
    container.scrollTo({
      left: child.offsetLeft - container.offsetLeft,
      behavior: "smooth",
    });
    setActiveSlide(idx);
  };

  // Auto-advance room cards smoothly on mobile (< 640px)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      if (typeof window === "undefined" || window.innerWidth >= 640) return;
      setActiveSlide((prev) => {
        const next = (prev + 1) % CATEGORY_TILES.length;
        const container = scrollContainerRef.current;
        const child = container?.children[next] as HTMLElement | undefined;
        if (container && child) {
          container.scrollTo({
            left: child.offsetLeft - container.offsetLeft,
            behavior: "smooth",
          });
        }
        return next;
      });
    }, 3600);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleManualScroll = () => {
    const container = scrollContainerRef.current;
    if (!container || window.innerWidth >= 640) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;
    Array.from(container.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft - container.offsetLeft + el.clientWidth / 2;
      const dist = Math.abs(center - elCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveSlide(closestIdx);
  };

  return (
    <section
      id="rooms"
      className="border-b border-hairline bg-canvas py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2, margin: "0px 0px -30px 0px" }}
          transition={{ duration: 0.7, ease: EASE_ARCHITECTURAL }}
          className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end lg:mb-12"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Curated Spatial Typologies
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.04] font-normal tracking-editorial text-ink">
              Rooms composed in timber &amp; limestone
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted sm:text-sm">
            Swipe or select a residential chapter to filter pieces engineered for
            the same proportion, shadow gap, and finish patina.
          </p>
        </motion.div>

        {/* Mobile: Auto-advancing snap-scroll carousel | Tablet: 2-col masonry | Desktop: 12-col editorial bento */}
        <div
          ref={scrollContainerRef}
          onScroll={handleManualScroll}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-12 lg:grid-rows-2 lg:gap-6"
        >
          {CATEGORY_TILES.map((tile, idx) => (
            <motion.button
              key={tile.id}
              type="button"
              whileTap={SQUASH_TAP}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.18, margin: "0px 0px -40px 0px" }}
              transition={{
                duration: 0.72,
                delay: idx * 0.1,
                ease: EASE_ARCHITECTURAL,
              }}
              onClick={() => handleSelectRoom(tile.category)}
              className={`group relative flex h-[340px] w-[86vw] shrink-0 snap-center flex-col justify-end overflow-hidden border border-hairline bg-surface text-left sm:h-auto sm:w-auto ${
                idx === 0
                  ? "sm:col-span-2 sm:min-h-[360px] lg:min-h-[540px]"
                  : "sm:min-h-[300px] lg:min-h-[258px]"
              } ${tile.spanClass}`}
            >
              <Image
                src={tile.image}
                alt={tile.title}
                fill
                sizes="(max-width: 639px) 86vw, (max-width: 1023px) 50vw, 55vw"
                className="photo-warm-grade object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-104"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent transition-opacity duration-500 group-hover:from-ink/85" />

              <div className="relative z-10 flex items-end justify-between gap-4 p-6 sm:p-7">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-canvas/80">
                    {tile.eyebrow} · {tile.pieceCount}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl tracking-editorial text-canvas sm:text-3xl">
                    {tile.title}
                  </h3>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-canvas/80">
                    {tile.description}
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-canvas/40 bg-canvas/10 text-canvas backdrop-blur-xs transition-colors duration-200 group-hover:bg-canvas group-hover:text-ink">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Mobile Auto-Carousel Indicator Dots */}
        <div className="mt-4 flex items-center justify-center gap-2 sm:hidden">
          {CATEGORY_TILES.map((tile, idx) => {
            const active = activeSlide === idx;
            return (
              <button
                key={tile.id}
                type="button"
                aria-label={`View ${tile.title}`}
                onClick={() => {
                  setIsPaused(true);
                  scrollToSlide(idx);
                }}
                className="py-1"
              >
                <motion.span
                  animate={{
                    width: active ? 28 : 10,
                    backgroundColor: active ? "#B85D3B" : "#E2DDD5",
                  }}
                  transition={SPRING_SNAPPY}
                  className="block h-[2px]"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
