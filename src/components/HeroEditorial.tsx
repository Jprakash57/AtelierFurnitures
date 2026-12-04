"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Compass } from "lucide-react";
import {
  FURNITURE_CATALOG,
  HERO_HOTSPOTS,
  HERO_SCENE_IMAGE,
} from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import {
  ARC_FLOAT_VARIANTS,
  EASE_ARCHITECTURAL,
  POSE_HAIRLINE_DRAW,
  POSE_IMAGE_SETTLE,
  POSE_MASK_REVEAL,
  SPRING_SNAPPY,
  SQUASH_TAP,
} from "@/lib/motion";

export function HeroEditorial() {
  const { openQuickView } = useStore();
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>("hs-sofa");
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  const scrollToCatalog = () => {
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative border-b border-hairline bg-canvas pt-16 lg:pt-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Column (Pose-to-Pose Choreography) */}
        <div className="order-2 flex flex-col justify-between border-b border-hairline px-4 py-7 sm:px-8 sm:py-12 lg:order-1 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-12 lg:py-16">
          <div>
            <div className="overflow-hidden">
              <motion.p
                custom={0.04}
                variants={POSE_MASK_REVEAL}
                initial="hidden"
                animate="visible"
                className="text-[10px] uppercase tracking-[0.22em] text-clay sm:text-[11px] sm:tracking-[0.26em]"
              >
                Architectural Timber &amp; Tactile Form · India
              </motion.p>
            </div>

            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[1.03] font-normal tracking-editorial text-ink sm:mt-5">
              <span className="block overflow-hidden">
                <motion.span
                  custom={0.1}
                  variants={POSE_MASK_REVEAL}
                  initial="hidden"
                  animate="visible"
                  className="block"
                >
                  Quiet
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  custom={0.18}
                  variants={POSE_MASK_REVEAL}
                  initial="hidden"
                  animate="visible"
                  className="block italic text-muted"
                >
                  monoliths
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  custom={0.26}
                  variants={POSE_MASK_REVEAL}
                  initial="hidden"
                  animate="visible"
                  className="block"
                >
                  for modern living.
                </motion.span>
              </span>
            </h1>

            {/* Step 2 of Pose-to-Pose: 1px Architectural Hairline Draw */}
            <motion.div
              custom={0.34}
              variants={POSE_HAIRLINE_DRAW}
              initial="hidden"
              animate="visible"
              className="my-5 h-px w-full bg-hairline sm:my-7"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: EASE_ARCHITECTURAL }}
              className="max-w-md text-sm leading-relaxed text-muted sm:text-base"
            >
              Seasoned Burma teak, honed Roman travertine, and 680 GSM Belgian
              bouclé—joined with exposed wedged tenons and delivered white-glove
              to your residence.
            </motion.p>

            {/* Primary CTA with Squash & Stretch */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE_ARCHITECTURAL }}
              className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4"
            >
              <motion.button
                type="button"
                whileTap={SQUASH_TAP}
                onClick={scrollToCatalog}
                className="inline-flex items-center gap-2.5 bg-ink px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-canvas transition-colors hover:bg-clay sm:px-6 sm:py-3.5 sm:text-xs"
              >
                <span>Explore Collection</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
              </motion.button>

              <motion.button
                type="button"
                whileTap={SQUASH_TAP}
                onClick={() => openQuickView("kanso-modular-sofa")}
                className="inline-flex items-center gap-2 border border-hairline bg-surface px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink sm:px-5 sm:py-3.5 sm:text-xs"
              >
                <span>Configure Kanso</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Architectural Specification Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.58, ease: EASE_ARCHITECTURAL }}
            className="mt-7 grid grid-cols-3 gap-2 border-t border-hairline pt-5 sm:mt-10 sm:pt-6"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                Timber Moisture
              </p>
              <p className="mt-1 font-serif text-lg text-ink">8–10% Kiln</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                Joinery
              </p>
              <p className="mt-1 font-serif text-lg text-ink">Mortise &amp; Tenon</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                Placement
              </p>
              <p className="mt-1 font-serif text-lg text-ink">White-Glove</p>
            </div>
          </motion.div>
        </div>

        {/* Right Interactive Room Staging Scene (First on Mobile for Immediate Visual Impact) */}
        <div className="relative order-1 min-h-[300px] overflow-hidden bg-surface sm:min-h-[480px] lg:order-2 lg:col-span-7 lg:min-h-[680px]">
          {/* Step 3 of Pose-to-Pose: Room Photography Settle + Subtle Scroll Depth */}
          <motion.div
            custom={0.38}
            variants={POSE_IMAGE_SETTLE}
            initial="hidden"
            animate="visible"
            style={{ y: heroImageY }}
            className="relative -inset-y-6 h-[calc(100%+3rem)] w-full"
          >
            <Image
              src={HERO_SCENE_IMAGE}
              alt="Minimalist warm living room featuring solid teak low-slung sofa, travertine plinth table, and sculptural lounge chair"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="photo-warm-grade object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
          </motion.div>

          {/* Scene Staging Label (Tablet & Desktop only) */}
          <div className="pointer-events-none absolute left-6 top-6 hidden items-center gap-2 border border-canvas/30 bg-ink/60 px-3 py-1.5 backdrop-blur-sm sm:flex">
            <Compass className="h-3.5 w-3.5 text-canvas" strokeWidth={1.5} />
            <span className="text-[10px] uppercase tracking-[0.2em] text-canvas">
              Interactive Room Study · Tap Pins
            </span>
          </div>

          {/* 3. Staging the Focus Hotspot Pins + Above-Pin Floating Cards (Tablet & Desktop only) */}
          {HERO_HOTSPOTS.map((spot) => {
            const product = FURNITURE_CATALOG.find((p) => p.id === spot.productId);
            if (!product) return null;
            const isActive = activeHotspotId === spot.id;
            const someOtherActive =
              activeHotspotId !== null && activeHotspotId !== spot.id;

            const alignClass =
              spot.align === "right"
                ? "right-0"
                : spot.align === "center"
                  ? "left-1/2 -translate-x-1/2"
                  : "left-0";

            return (
              <div
                key={spot.id}
                style={{
                  left: `${spot.xPercent}%`,
                  top: `${spot.yPercent}%`,
                }}
                onMouseEnter={() => setActiveHotspotId(spot.id)}
                className="absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
              >
                <motion.button
                  type="button"
                  whileTap={SQUASH_TAP}
                  animate={{
                    opacity: someOtherActive ? 0.52 : 1,
                    scale: isActive ? 1.12 : 1,
                  }}
                  transition={SPRING_SNAPPY}
                  onClick={() =>
                    setActiveHotspotId(isActive ? null : spot.id)
                  }
                  aria-label={`Inspect ${product.title}`}
                  className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-canvas/90 bg-ink/80 text-canvas backdrop-blur-sm"
                >
                  <span className="h-2 w-2 rounded-full bg-canvas transition-transform duration-200 group-hover:scale-125" />
                  {isActive && (
                    <span className="absolute inset-0 animate-ping rounded-full border border-canvas/50" />
                  )}
                </motion.button>

                {/* 7. Moving in Arcs: Floating Info Card Positioned Directly Above Active Pin */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      variants={ARC_FLOAT_VARIANTS}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className={`absolute bottom-12 z-30 w-64 border border-hairline bg-canvas/95 p-4 backdrop-blur-md ${alignClass}`}
                    >
                      <p className="text-[10px] uppercase tracking-[0.2em] text-clay">
                        {product.category} · {product.collection}
                      </p>
                      <p className="mt-1 font-serif text-lg leading-tight text-ink">
                        {product.title}
                      </p>
                      <p className="mt-1 text-[11px] text-muted">
                        {product.dimensions}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-hairline pt-2.5">
                        <span className="text-xs font-medium tabular-nums text-ink">
                          {formatINR(product.finishes[0].price)}
                        </span>
                        <motion.button
                          type="button"
                          whileTap={SQUASH_TAP}
                          onClick={() => openQuickView(product.id)}
                          className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-ink underline-offset-4 hover:text-clay hover:underline"
                        >
                          <span>Inspect</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
