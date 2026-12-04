"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Eye, Heart, Plus } from "lucide-react";
import { type FurniturePiece } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import {
  EASE_ARCHITECTURAL,
  FOLLOW_THROUGH_CONTAINER,
  FOLLOW_THROUGH_ITEM,
  SPRING_HEAVY,
  SPRING_SNAPPY,
  SQUASH_TAP,
} from "@/lib/motion";

interface ProductCardProps {
  piece: FurniturePiece;
  index: number;
  staggerOffset?: boolean;
}

export function ProductCard({
  piece,
  index,
  staggerOffset = false,
}: ProductCardProps) {
  const {
    hoveredProductId,
    setHoveredProductId,
    openQuickView,
    addToCart,
    wishlistIds,
    toggleWishlist,
  } = useStore();

  const [selectedFinishId, setSelectedFinishId] = useState(piece.finishes[0].id);
  const [cardHovered, setCardHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const activeFinish =
    piece.finishes.find((f) => f.id === selectedFinishId) ?? piece.finishes[0];
  const isWishlisted = wishlistIds.includes(piece.id);
  const isSiblingDimmed =
    hoveredProductId !== null && hoveredProductId !== piece.id;
  const isFocused = hoveredProductId === piece.id;

  const handleQuickAdd = () => {
    addToCart(piece, activeFinish);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 48, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16, margin: "0px 0px -40px 0px" }}
      transition={{
        duration: 0.75,
        delay: (index % 2) * 0.09,
        ease: EASE_ARCHITECTURAL,
        layout: SPRING_HEAVY,
      }}
      className={`h-full ${staggerOffset ? "lg:mt-6" : ""}`}
    >
      <motion.article
        animate={{
          opacity: isSiblingDimmed ? 0.65 : 1,
          y: isFocused ? -4 : 0,
        }}
        transition={{
          opacity: { duration: 0.28, ease: EASE_ARCHITECTURAL },
          y: SPRING_HEAVY,
        }}
        onMouseEnter={() => {
          setHoveredProductId(piece.id);
          setCardHovered(true);
        }}
        onMouseLeave={() => {
          setHoveredProductId(null);
          setCardHovered(false);
        }}
        className={`group flex h-full flex-col border border-hairline bg-canvas transition-colors duration-300 ${
          isFocused ? "border-ink/35" : ""
        }`}
      >
      {/* Photo Stage with Secondary Action (Zoom + Macro Cross-Fade) */}
      <div className="relative aspect-[4/3] overflow-hidden border-b border-hairline bg-surface">
        <button
          type="button"
          onClick={() => openQuickView(piece.id, activeFinish.id)}
          aria-label={`Inspect ${piece.title}`}
          className="relative block h-full w-full text-left"
        >
          {/* Primary View */}
          <motion.div
            animate={{ scale: cardHovered ? 1.04 : 1 }}
            transition={{ duration: 0.65, ease: EASE_ARCHITECTURAL }}
            className="relative h-full w-full"
          >
            <Image
              src={activeFinish.image}
              alt={`${piece.title} in ${activeFinish.name}`}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 36vw"
              className="photo-warm-grade object-cover"
            />
          </motion.div>

          {/* 8. Secondary Action: Macro Wood / Upholstery Detail Cross-Fade */}
          <motion.div
            initial={false}
            animate={{ opacity: cardHovered ? 1 : 0 }}
            transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src={activeFinish.detailImage}
              alt={`${activeFinish.name} craft detail`}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 36vw"
              className="photo-warm-grade object-cover"
            />
            <span className="absolute bottom-3 left-3 border border-canvas/40 bg-ink/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-canvas backdrop-blur-xs">
              Joinery &amp; Texture Detail
            </span>
          </motion.div>
        </button>

        {/* Top-left editorial badge */}
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
          <span className="border border-hairline bg-canvas/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-ink backdrop-blur-xs">
            {piece.category}
          </span>
          {piece.badge && (
            <span className="bg-clay px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-canvas">
              {piece.badge}
            </span>
          )}
        </div>

        {/* 9. Snappy Timing: Wishlist Toggle & Quick-View Trigger */}
        <div className="absolute right-3 top-3 flex items-center gap-1.5">
          <motion.button
            type="button"
            whileTap={SQUASH_TAP}
            animate={{ scale: isWishlisted ? [1, 1.2, 1] : 1 }}
            transition={SPRING_SNAPPY}
            onClick={() => toggleWishlist(piece.id)}
            aria-label={
              isWishlisted ? `Remove ${piece.title} from saved` : `Save ${piece.title}`
            }
            className="flex h-9 w-9 items-center justify-center border border-hairline bg-canvas/90 text-ink backdrop-blur-xs transition-colors hover:border-ink"
          >
            <Heart
              className={`h-4 w-4 transition-colors duration-150 ${
                isWishlisted ? "fill-clay text-clay" : "text-ink"
              }`}
              strokeWidth={1.5}
            />
          </motion.button>

          <motion.button
            type="button"
            whileTap={SQUASH_TAP}
            transition={SPRING_SNAPPY}
            onClick={() => openQuickView(piece.id, activeFinish.id)}
            aria-label={`Quick configure ${piece.title}`}
            className="flex h-9 w-9 items-center justify-center border border-hairline bg-canvas/90 text-ink backdrop-blur-xs transition-colors hover:border-ink"
          >
            <Eye className="h-4 w-4" strokeWidth={1.5} />
          </motion.button>
        </div>
      </div>

      {/* Product Copy & Tactile Finish Configurator */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
            {piece.collection}
          </p>

          <button
            type="button"
            onClick={() => openQuickView(piece.id, activeFinish.id)}
            className="mt-1.5 block w-full text-left"
          >
            <h3 className="font-serif text-2xl leading-snug tracking-editorial text-ink">
              {piece.title}
            </h3>
            {/* 8. Secondary Action: Expanding architectural hairline below title */}
            <motion.span
              initial={false}
              animate={{ scaleX: cardHovered ? 1 : 0 }}
              transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
              style={{ originX: 0 }}
              className="mt-1.5 block h-px w-full bg-ink/45"
            />
          </button>

          <p className="mt-2.5 text-xs leading-relaxed text-muted">
            {piece.tagline}
          </p>

          {/* 1. Squash & Stretch: Wood & Upholstery Finish Swatch Switcher */}
          <div className="mt-4">
            <div className="flex items-center gap-2.5">
              {piece.finishes.map((finish) => {
                const isSelected = finish.id === activeFinish.id;
                return (
                  <motion.button
                    key={finish.id}
                    type="button"
                    whileTap={SQUASH_TAP}
                    transition={SPRING_SNAPPY}
                    onClick={() => setSelectedFinishId(finish.id)}
                    aria-label={`Select ${finish.name}`}
                    title={finish.name}
                    className={`relative flex h-7 w-7 items-center justify-center rounded-full border p-0.5 transition-colors duration-200 ${
                      isSelected ? "border-ink" : "border-hairline hover:border-muted"
                    }`}
                  >
                    <span
                      className="h-full w-full rounded-full"
                      style={{
                        background: `linear-gradient(135deg, ${finish.swatchHex} 58%, ${finish.grainHex} 58%)`,
                      }}
                    />
                  </motion.button>
                );
              })}
              <span className="ml-1 truncate text-[11px] text-muted">
                {activeFinish.name}
              </span>
            </div>
          </div>
        </div>

        {/* 5. Follow-Through: Secondary metadata staggers 40ms after swatch switch */}
        <motion.div
          key={activeFinish.id}
          variants={FOLLOW_THROUGH_CONTAINER}
          initial="hidden"
          animate="visible"
          className="mt-5 border-t border-hairline pt-4"
        >
          <motion.div
            variants={FOLLOW_THROUGH_ITEM}
            className="flex items-baseline justify-between gap-3"
          >
            <span className="font-serif text-2xl tabular-nums text-ink">
              {formatINR(activeFinish.price)}
            </span>
            <span className="border border-hairline bg-surface px-2 py-0.5 text-[10px] tracking-[0.08em] text-muted tabular-nums">
              {piece.dimensions}
            </span>
          </motion.div>

          <motion.p
            variants={FOLLOW_THROUGH_ITEM}
            className="mt-1.5 truncate text-[11px] text-muted"
          >
            {activeFinish.timberSpec}
          </motion.p>

          <motion.div
            variants={FOLLOW_THROUGH_ITEM}
            className="mt-4 flex items-center gap-2.5"
          >
            {/* 10. Exaggerated Feedback: Checkmark morph on add */}
            <motion.button
              type="button"
              whileTap={SQUASH_TAP}
              onClick={handleQuickAdd}
              className={`flex flex-1 items-center justify-center gap-2 px-4 py-3 text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 ${
                justAdded
                  ? "bg-brass text-canvas"
                  : "bg-ink text-canvas hover:bg-clay"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={SPRING_SNAPPY}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Added to Bag</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={SPRING_SNAPPY}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Add to Bag</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              type="button"
              whileTap={SQUASH_TAP}
              onClick={() => openQuickView(piece.id, activeFinish.id)}
              className="border border-hairline bg-surface px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
            >
              Specs
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
      </motion.article>
    </motion.div>
  );
}
