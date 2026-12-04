"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import {
  DRAWER_ANTICIPATION,
  EASE_ARCHITECTURAL,
  FOLLOW_THROUGH_CONTAINER,
  FOLLOW_THROUGH_ITEM,
  SPRING_SNAPPY,
  SQUASH_TAP,
} from "@/lib/motion";

export function QuickViewDrawer() {
  const {
    drawerMode,
    closeDrawer,
    quickViewProduct,
    quickViewFinishId,
    setQuickViewFinishId,
    addToCart,
    cart,
    cartCount,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    openCartDrawer,
  } = useStore();

  const [addedConfirm, setAddedConfirm] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeDrawer]);

  const activeFinish = quickViewProduct
    ? quickViewProduct.finishes.find((f) => f.id === quickViewFinishId) ??
      quickViewProduct.finishes[0]
    : null;

  const handleAddConfigured = () => {
    if (!quickViewProduct || !activeFinish) return;
    addToCart(quickViewProduct, activeFinish);
    setAddedConfirm(true);
    setTimeout(() => setAddedConfirm(false), 1200);
  };

  return (
    <AnimatePresence>
      {drawerMode !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
          onClick={closeDrawer}
          className="fixed inset-0 z-50 flex justify-end bg-ink/40 backdrop-blur-xs"
        >
          {/* 2. Anticipation / Wind-Up: 80ms backward pull before entering viewport */}
          <motion.aside
            variants={DRAWER_ANTICIPATION}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            aria-label={
              drawerMode === "quickview"
                ? "Product configurator"
                : "Shopping bag"
            }
            className="flex h-full w-full max-w-lg flex-col border-l border-hairline bg-canvas"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4 sm:px-7">
              <div className="flex items-center gap-4">
                {quickViewProduct && (
                  <button
                    type="button"
                    onClick={() =>
                      drawerMode === "cart" ? closeDrawer() : openCartDrawer()
                    }
                    className="text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
                  >
                    {drawerMode === "quickview"
                      ? `View Bag (${cartCount})`
                      : "Selected Pieces"}
                  </button>
                )}
                {!quickViewProduct && (
                  <p className="text-[11px] uppercase tracking-[0.2em] text-ink">
                    Your Bag ({cartCount})
                  </p>
                )}
              </div>

              <motion.button
                type="button"
                whileTap={SQUASH_TAP}
                onClick={closeDrawer}
                aria-label="Close drawer"
                className="flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink transition-colors hover:border-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </motion.button>
            </div>

            {/* QUICK-VIEW CONFIGURATOR */}
            {drawerMode === "quickview" && quickViewProduct && activeFinish && (
              <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
                <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-surface">
                  <Image
                    src={activeFinish.image}
                    alt={`${quickViewProduct.title} in ${activeFinish.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 480px"
                    className="photo-warm-grade object-cover"
                  />
                </div>

                {/* 5. Follow-Through: Staggered 40ms metadata rows */}
                <motion.div
                  key={`${quickViewProduct.id}-${activeFinish.id}`}
                  variants={FOLLOW_THROUGH_CONTAINER}
                  initial="hidden"
                  animate="visible"
                  className="mt-6"
                >
                  <motion.p
                    variants={FOLLOW_THROUGH_ITEM}
                    className="text-[10px] uppercase tracking-[0.22em] text-clay"
                  >
                    {quickViewProduct.category} · {quickViewProduct.collection}
                  </motion.p>

                  <motion.h3
                    variants={FOLLOW_THROUGH_ITEM}
                    className="mt-1.5 font-serif text-3xl leading-tight tracking-editorial text-ink"
                  >
                    {quickViewProduct.title}
                  </motion.h3>

                  <motion.div
                    variants={FOLLOW_THROUGH_ITEM}
                    className="mt-3 flex items-baseline justify-between border-b border-hairline pb-4"
                  >
                    <span className="font-serif text-2xl tabular-nums text-ink">
                      {formatINR(activeFinish.price)}
                    </span>
                    <span className="text-[11px] text-muted">
                      Inclusive of all taxes
                    </span>
                  </motion.div>

                  <motion.p
                    variants={FOLLOW_THROUGH_ITEM}
                    className="mt-4 text-xs leading-relaxed text-muted sm:text-sm"
                  >
                    {quickViewProduct.description}
                  </motion.p>

                  {/* Finish Selector */}
                  <motion.div variants={FOLLOW_THROUGH_ITEM} className="mt-6">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
                      Select Timber &amp; Upholstery
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {quickViewProduct.finishes.map((finish) => {
                        const selected = finish.id === activeFinish.id;
                        return (
                          <motion.button
                            key={finish.id}
                            type="button"
                            whileTap={SQUASH_TAP}
                            onClick={() => setQuickViewFinishId(finish.id)}
                            className={`flex w-full items-center justify-between border p-3 text-left transition-colors ${
                              selected
                                ? "border-ink bg-surface"
                                : "border-hairline bg-canvas hover:border-muted"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className="h-6 w-6 shrink-0 rounded-full border border-hairline"
                                style={{
                                  background: `linear-gradient(135deg, ${finish.swatchHex} 58%, ${finish.grainHex} 58%)`,
                                }}
                              />
                              <div>
                                <p className="text-xs font-medium text-ink">
                                  {finish.name}
                                </p>
                                <p className="text-[11px] text-muted">
                                  {finish.timberSpec}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-medium tabular-nums text-ink">
                              {formatINR(finish.price)}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>

                  {/* Architectural Spec Sheet */}
                  <motion.div
                    variants={FOLLOW_THROUGH_ITEM}
                    className="mt-6 grid grid-cols-2 gap-4 border-t border-hairline pt-5"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Dimensions (W × D × H)
                      </p>
                      <p className="mt-1 text-xs font-medium tabular-nums text-ink">
                        {quickViewProduct.dimensions}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Net Mass
                      </p>
                      <p className="mt-1 text-xs font-medium tabular-nums text-ink">
                        {quickViewProduct.weight}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Joinery Architecture
                      </p>
                      <p className="mt-1 text-xs text-ink">
                        {quickViewProduct.joinery}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Dispatch Lead Time
                      </p>
                      <p className="mt-1 text-xs text-clay">
                        {quickViewProduct.leadTime}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            )}

            {/* Quick-View Footer Action */}
            {drawerMode === "quickview" && quickViewProduct && activeFinish && (
              <div className="border-t border-hairline bg-surface px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3">
                  <motion.button
                    type="button"
                    whileTap={SQUASH_TAP}
                    onClick={handleAddConfigured}
                    className={`flex flex-1 items-center justify-center gap-2 py-3.5 text-xs uppercase tracking-[0.2em] text-canvas transition-colors ${
                      addedConfirm ? "bg-brass" : "bg-ink hover:bg-clay"
                    }`}
                  >
                    {addedConfirm ? (
                      <>
                        <Check className="h-4 w-4" strokeWidth={1.5} />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                        <span>
                          Add to Bag · {formatINR(activeFinish.price)}
                        </span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            )}

            {/* SHOPPING BAG MODE */}
            {drawerMode === "cart" && (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
                  {cart.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                      <ShoppingBag
                        className="h-8 w-8 text-muted"
                        strokeWidth={1.5}
                      />
                      <p className="mt-4 font-serif text-2xl text-ink">
                        Your specification bag is empty
                      </p>
                      <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
                        Select any timber finish from the architectural catalog to
                        compose your residential schedule.
                      </p>
                      <motion.button
                        type="button"
                        whileTap={SQUASH_TAP}
                        onClick={closeDrawer}
                        className="mt-6 border border-ink px-6 py-3 text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-canvas"
                      >
                        Return to Catalog
                      </motion.button>
                    </div>
                  ) : (
                    <motion.div
                      variants={FOLLOW_THROUGH_CONTAINER}
                      initial="hidden"
                      animate="visible"
                      className="space-y-5"
                    >
                      {cart.map((item) => (
                        <motion.div
                          key={item.key}
                          layout
                          variants={FOLLOW_THROUGH_ITEM}
                          className="flex gap-4 border-b border-hairline pb-5"
                        >
                          <div className="relative h-24 w-24 shrink-0 overflow-hidden border border-hairline bg-surface">
                            <Image
                              src={item.finish.image}
                              alt={item.product.title}
                              fill
                              sizes="96px"
                              className="photo-warm-grade object-cover"
                            />
                          </div>

                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-serif text-lg leading-tight text-ink">
                                  {item.product.title}
                                </h4>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.key)}
                                  aria-label={`Remove ${item.product.title}`}
                                  className="text-muted transition-colors hover:text-clay"
                                >
                                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                                </button>
                              </div>
                              <p className="mt-1 text-[11px] text-muted">
                                {item.finish.name}
                              </p>
                              <p className="text-[10px] text-muted tabular-nums">
                                {item.product.dimensions}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center border border-hairline bg-surface">
                                <motion.button
                                  type="button"
                                  whileTap={SQUASH_TAP}
                                  transition={SPRING_SNAPPY}
                                  onClick={() => updateQuantity(item.key, -1)}
                                  aria-label="Decrease quantity"
                                  className="flex h-7 w-7 items-center justify-center text-ink"
                                >
                                  <Minus className="h-3 w-3" strokeWidth={1.5} />
                                </motion.button>
                                <span className="w-7 text-center text-xs tabular-nums text-ink">
                                  {item.quantity}
                                </span>
                                <motion.button
                                  type="button"
                                  whileTap={SQUASH_TAP}
                                  transition={SPRING_SNAPPY}
                                  onClick={() => updateQuantity(item.key, 1)}
                                  aria-label="Increase quantity"
                                  className="flex h-7 w-7 items-center justify-center text-ink"
                                >
                                  <Plus className="h-3 w-3" strokeWidth={1.5} />
                                </motion.button>
                              </div>

                              <span className="text-sm font-medium tabular-nums text-ink">
                                {formatINR(item.finish.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="border-t border-hairline bg-surface px-5 py-5 sm:px-7">
                    <div className="flex items-center gap-2 text-[11px] text-muted">
                      <Truck className="h-4 w-4 text-brass" strokeWidth={1.5} />
                      <span>
                        Complimentary white-glove room placement &amp; packaging
                        removal included.
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between border-t border-hairline pt-4">
                      <span className="text-xs uppercase tracking-[0.2em] text-muted">
                        Estimated Subtotal
                      </span>
                      <span className="font-serif text-2xl tabular-nums text-ink">
                        {formatINR(cartSubtotal)}
                      </span>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={SQUASH_TAP}
                      onClick={() => {
                        closeDrawer();
                      }}
                      className="mt-4 flex w-full items-center justify-center gap-2 bg-ink py-3.5 text-xs uppercase tracking-[0.2em] text-canvas transition-colors hover:bg-clay"
                    >
                      <span>Request Private Proposal</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </motion.button>
                  </div>
                )}
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
