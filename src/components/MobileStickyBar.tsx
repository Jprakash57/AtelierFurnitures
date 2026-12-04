"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useStore, type FilterCategory } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import { SPRING_SNAPPY, SQUASH_TAP } from "@/lib/motion";

const QUICK_FILTERS: FilterCategory[] = ["All", "Living", "Dining", "Bedroom"];

export function MobileStickyBar() {
  const {
    activeCategory,
    setActiveCategory,
    cartCount,
    cartSubtotal,
    openCartDrawer,
  } = useStore();

  const selectCategory = (cat: FilterCategory) => {
    setActiveCategory(cat);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-canvas/95 px-3 py-2.5 backdrop-blur-md sm:hidden">
      <div className="flex items-center justify-between gap-2">
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {QUICK_FILTERS.map((cat) => {
            const active = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileTap={SQUASH_TAP}
                transition={SPRING_SNAPPY}
                onClick={() => selectCategory(cat)}
                className={`shrink-0 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "bg-ink text-canvas"
                    : "border border-hairline bg-surface text-muted"
                }`}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        <motion.button
          type="button"
          whileTap={SQUASH_TAP}
          onClick={openCartDrawer}
          className="flex shrink-0 items-center gap-2 bg-clay px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-canvas"
        >
          <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span className="tabular-nums">
            {cartCount > 0 ? formatINR(cartSubtotal) : "Bag (0)"}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
