"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { CRAFT_PILLARS, type CraftPillar } from "@/data/catalog";
import { EASE_ARCHITECTURAL } from "@/lib/motion";

function CraftParallaxRow({
  pillar,
  reversed,
}: {
  pillar: CraftPillar;
  reversed: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const cardY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <div
      ref={rowRef}
      className="grid grid-cols-1 items-center gap-8 border-b border-hairline py-12 last:border-b-0 sm:py-16 lg:grid-cols-12 lg:gap-12"
    >
      {/* Parallax Material Photography */}
      <div
        className={`relative h-[320px] overflow-hidden border border-hairline bg-canvas sm:h-[420px] lg:col-span-7 ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <motion.div
          style={{ y: imageY }}
          className="relative -inset-y-10 h-[calc(100%+5rem)] w-full"
        >
          <Image
            src={pillar.image}
            alt={pillar.title}
            fill
            sizes="(max-width: 1023px) 100vw, 56vw"
            className="photo-warm-grade object-cover"
          />
        </motion.div>
        <span className="absolute left-4 top-4 border border-hairline bg-canvas/90 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-ink backdrop-blur-xs">
          Material Study {pillar.index}
        </span>
      </div>

      {/* Editorial Copy & Architectural Spec Block */}
      <motion.div
        style={{ y: cardY }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2, margin: "0px 0px -40px 0px" }}
        transition={{ duration: 0.75, ease: EASE_ARCHITECTURAL }}
        className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}
      >
        <p className="text-[11px] uppercase tracking-[0.22em] text-clay">
          {pillar.subtitle}
        </p>
        <h3 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.08] font-normal tracking-editorial text-ink">
          {pillar.title}
        </h3>
        <div className="my-5 h-px w-20 bg-ink/30" />
        <p className="text-sm leading-relaxed text-muted">{pillar.description}</p>

        <div className="mt-6 flex items-baseline justify-between border-t border-hairline pt-4">
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
            {pillar.specLabel}
          </span>
          <span className="font-serif text-lg text-ink">{pillar.specValue}</span>
        </div>
      </motion.div>
    </div>
  );
}

export function CraftsmanshipParallax() {
  return (
    <section
      id="craftsmanship"
      className="border-b border-hairline bg-surface py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mb-8 border-b border-hairline pb-8 lg:mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
            Provenance &amp; Tectonics
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.04] font-normal tracking-editorial text-ink">
              Honest materials, zero veneers
            </h2>
            <p className="max-w-md text-xs leading-relaxed text-muted sm:text-sm">
              Every Atelier Maren silhouette is crafted in small batches by master
              joiners in Jodhpur and Bengaluru using seasoned solid timber,
              Flemish textiles, and sand-cast brass.
            </p>
          </div>
        </div>

        <div>
          {CRAFT_PILLARS.map((pillar, idx) => (
            <CraftParallaxRow
              key={pillar.id}
              pillar={pillar}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
