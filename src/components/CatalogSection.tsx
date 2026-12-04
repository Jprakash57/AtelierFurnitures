"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, SlidersHorizontal, Sparkles } from "lucide-react";
import { FURNITURE_CATALOG } from "@/data/catalog";
import { useStore, type FilterCategory } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { SPRING_SNAPPY, SQUASH_TAP } from "@/lib/motion";

const CATEGORIES: { key: FilterCategory; label: string; count: number }[] = [
  { key: "All", label: "All Pieces", count: FURNITURE_CATALOG.length },
  {
    key: "Living",
    label: "Living",
    count: FURNITURE_CATALOG.filter((p) => p.category === "Living").length,
  },
  {
    key: "Dining",
    label: "Dining",
    count: FURNITURE_CATALOG.filter((p) => p.category === "Dining").length,
  },
  {
    key: "Bedroom",
    label: "Bedroom",
    count: FURNITURE_CATALOG.filter((p) => p.category === "Bedroom").length,
  },
];

export function CatalogSection() {
  const { activeCategory, setActiveCategory } = useStore();

  const filteredPieces = useMemo(() => {
    if (activeCategory === "All") return FURNITURE_CATALOG;
    return FURNITURE_CATALOG.filter((piece) => piece.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="catalog"
      className="border-b border-hairline bg-canvas py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Heading + Snappy layoutId Filter Tabs */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-hairline pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-clay">
              Curated Architectural Catalog
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.04] font-normal tracking-editorial text-ink">
              Bespoke pieces, switchable finishes
            </h2>
          </div>

          {/* 9. Snappy Timing: layoutId shared underline filter tabs */}
          <div
            role="tablist"
            aria-label="Filter catalog by room"
            className="no-scrollbar flex items-center gap-6 overflow-x-auto border-b border-hairline/70 lg:border-b-0"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <motion.button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  whileTap={SQUASH_TAP}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`relative shrink-0 pb-3 text-xs uppercase tracking-[0.18em] transition-colors duration-200 ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span>
                    {cat.label}{" "}
                    <span className="text-[10px] tabular-nums text-muted">
                      ({cat.count})
                    </span>
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="catalog-filter-underline"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-ink"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Desktop 12-Col Layout with Sticky Sidebar Navigation */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Desktop Sticky Sidebar (1024px+) */}
          <aside className="hidden lg:sticky lg:top-28 lg:col-span-3 lg:block">
            <div className="border border-hairline bg-surface p-6">
              <div className="flex items-center gap-2 border-b border-hairline pb-4">
                <SlidersHorizontal className="h-4 w-4 text-ink" strokeWidth={1.5} />
                <p className="text-[11px] uppercase tracking-[0.22em] text-ink">
                  Atelier Index
                </p>
              </div>

              <div className="mt-4 space-y-2">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setActiveCategory(cat.key)}
                      className={`flex w-full items-center justify-between border-b border-hairline/70 py-2.5 text-left text-xs transition-colors ${
                        active
                          ? "font-medium text-ink"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className="tabular-nums text-[11px]">
                        0{cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-4 border-t border-hairline pt-5">
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brass" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs font-medium text-ink">
                      Complimentary Timber Swatches
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      Request physical Burma teak, walnut, and bouclé cuttings
                      couriered within 48 hours.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-clay" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs font-medium text-ink">
                      15-Year Structural Warranty
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      Every mortise-and-tenon joint is guaranteed against seasonal
                      movement across Indian climates.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid: Clean aligned grid across mobile, tablet & desktop */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:items-stretch sm:gap-6 lg:col-span-9 lg:gap-8">
            {filteredPieces.map((piece, idx) => (
              <ProductCard
                key={piece.id}
                piece={piece}
                index={idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
