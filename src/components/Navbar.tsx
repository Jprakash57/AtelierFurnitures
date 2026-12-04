"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  type PanInfo,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Heart,
  Menu,
  ShoppingBag,
  X,
} from "lucide-react";
import { useStore, type FilterCategory } from "@/context/StoreContext";
import { FURNITURE_CATALOG } from "@/data/catalog";
import { formatINR } from "@/lib/format";
import {
  EASE_ARCHITECTURAL,
  MEGAMENU_ANTICIPATION,
  SPRING_HEAVY,
  SPRING_SNAPPY,
  SQUASH_TAP,
} from "@/lib/motion";

const NAV_ROOMS: { label: string; category: FilterCategory; note: string }[] = [
  { label: "All Architectural Pieces", category: "All", note: "10 curated works" },
  { label: "Living Sanctuary", category: "Living", note: "Sofas, plinths & lounge" },
  { label: "Dining & Gather", category: "Dining", note: "Trestle tables & cord chairs" },
  { label: "Quiet Bedroom", category: "Bedroom", note: "Floating beds & chests" },
];

export function Navbar() {
  const {
    cartCount,
    bagPulseKey,
    wishlistIds,
    openCartDrawer,
    openQuickView,
    setActiveCategory,
  } = useStore();

  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigateToCatalog = (category: FilterCategory) => {
    setActiveCategory(category);
    setMegaOpen(false);
    setMobileMenuOpen(false);
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navigateToSection = (sectionId: string) => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleMobileDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -75 || info.velocity.x < -340) {
      setMobileMenuOpen(false);
    }
  };

  const featuredPiece = FURNITURE_CATALOG[0];

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || megaOpen
            ? "bg-canvas/90 backdrop-blur-md border-b border-hairline"
            : "bg-canvas/75 backdrop-blur-sm border-b border-hairline/70"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:h-20 lg:px-12">
          {/* Mobile menu button */}
          <div className="flex items-center gap-3 lg:hidden">
            <motion.button
              type="button"
              whileTap={SQUASH_TAP}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-hairline bg-surface/60 text-ink"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </motion.button>
          </div>

          {/* Desktop navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className="group flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:text-clay"
            >
              <span>Collections</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-clay" : ""
                }`}
                strokeWidth={1.5}
              />
            </button>
            <button
              type="button"
              onClick={() => navigateToSection("rooms")}
              className="text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
            >
              Rooms
            </button>
            <button
              type="button"
              onClick={() => navigateToSection("craftsmanship")}
              className="text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
            >
              Craftsmanship
            </button>
          </nav>

          {/* Center Editorial Wordmark */}
          <a
            href="#top"
            className="flex flex-col items-center text-center"
          >
            <span className="font-serif text-xl tracking-[0.14em] text-ink sm:text-2xl">
              ATELIER MAREN
            </span>
            <span className="hidden text-[9px] uppercase tracking-[0.32em] text-muted sm:block">
              Timber &amp; Architectural Form
            </span>
          </a>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => navigateToCatalog("All")}
              className="hidden items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink sm:flex"
              aria-label={`Saved pieces (${wishlistIds.length})`}
            >
              <Heart
                className={`h-4 w-4 ${
                  wishlistIds.length > 0 ? "fill-clay text-clay" : ""
                }`}
                strokeWidth={1.5}
              />
              <span className="tabular-nums">{wishlistIds.length}</span>
            </button>

            <motion.button
              type="button"
              whileTap={SQUASH_TAP}
              onClick={openCartDrawer}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="relative flex items-center gap-2.5 border border-ink/20 bg-surface/80 px-3.5 py-2 text-xs uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink hover:bg-surface"
            >
              {/* 10. Exaggerated Feedback: Spring bounce on bag icon */}
              <motion.span
                key={`icon-${bagPulseKey}`}
                initial={bagPulseKey > 0 ? { y: 0, rotate: 0 } : false}
                animate={
                  bagPulseKey > 0
                    ? { y: [0, -5, 1, 0], rotate: [0, -10, 7, 0] }
                    : { y: 0, rotate: 0 }
                }
                transition={{ duration: 0.44, ease: EASE_ARCHITECTURAL }}
                className="inline-flex"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
              </motion.span>
              <span className="hidden sm:inline">Bag</span>
              {/* 10. Exaggerated Feedback: Overshoot counter pill pop */}
              <motion.span
                key={`count-${bagPulseKey}-${cartCount}`}
                initial={bagPulseKey > 0 ? { scale: 1 } : false}
                animate={
                  bagPulseKey > 0
                    ? { scale: [1, 1.35, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.38, ease: EASE_ARCHITECTURAL }}
                className="flex h-5 min-w-5 items-center justify-center bg-ink px-1.5 text-[10px] font-medium tabular-nums text-canvas"
              >
                {cartCount}
              </motion.span>
            </motion.button>
          </div>
        </div>

        {/* 2. Anticipation / Wind-Up Desktop Mega-Menu Drawer */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              variants={MEGAMENU_ANTICIPATION}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="hidden border-t border-hairline bg-canvas/98 backdrop-blur-lg lg:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-12 py-10">
                <div className="col-span-4 border-r border-hairline pr-8">
                  <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-muted">
                    Browse by Room
                  </p>
                  <ul className="space-y-3">
                    {NAV_ROOMS.map((room) => (
                      <li key={room.category}>
                        <button
                          type="button"
                          onClick={() => navigateToCatalog(room.category)}
                          className="group flex w-full items-baseline justify-between border-b border-hairline/70 pb-2.5 text-left transition-colors hover:border-ink"
                        >
                          <span className="font-serif text-2xl tracking-editorial text-ink group-hover:text-clay">
                            {room.label}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                            {room.note}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-4 border-r border-hairline pr-8">
                  <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-muted">
                    Timber &amp; Textile Library
                  </p>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Burma Heartwood Teak",
                        spec: "Kiln-dried to 9% moisture · Hand-rubbed tung oil",
                        color: "#A87C4F",
                      },
                      {
                        name: "Smoked American Walnut",
                        spec: "Fumed grain · Ebony butterfly spline keys",
                        color: "#5C4332",
                      },
                      {
                        name: "Flanders Wool Bouclé",
                        spec: "680 GSM undyed yarn · 85,000 Martindale rubs",
                        color: "#E4DDD0",
                      },
                      {
                        name: "Unlacquered C360 Brass",
                        spec: "Sand-cast pulls · Living architectural patina",
                        color: "#9A7B4F",
                      },
                    ].map((mat) => (
                      <button
                        key={mat.name}
                        type="button"
                        onClick={() => navigateToSection("craftsmanship")}
                        className="flex w-full items-center gap-3.5 text-left transition-opacity hover:opacity-75"
                      >
                        <span
                          className="h-7 w-7 shrink-0 border border-hairline"
                          style={{ backgroundColor: mat.color }}
                        />
                        <div>
                          <p className="text-sm font-medium text-ink">{mat.name}</p>
                          <p className="text-xs text-muted">{mat.spec}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-4">
                  <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-muted">
                    Atelier Spotlight
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMegaOpen(false);
                      openQuickView(featuredPiece.id);
                    }}
                    className="group block w-full border border-hairline bg-surface p-4 text-left transition-colors hover:border-ink/40"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-clay">
                        {featuredPiece.collection}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="font-serif text-xl text-ink">
                      {featuredPiece.title}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {featuredPiece.dimensions} ·{" "}
                      {formatINR(featuredPiece.finishes[0].price)}
                    </p>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Scroll Progress Architectural Hairline */}
        <motion.div
          style={{ scaleX, originX: 0 }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-clay/80"
        />
      </header>

      {/* Mobile Full-Screen Gesture-Draggable Menu Drawer (375px–1023px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={SPRING_HEAVY}
              drag="x"
              dragConstraints={{ left: -360, right: 0 }}
              dragElastic={{ left: 0.15, right: 0 }}
              onDragEnd={handleMobileDragEnd}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-[360px] flex-col justify-between overflow-y-auto border-r border-hairline bg-canvas p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-hairline pb-5">
                  <div>
                    <p className="font-serif text-xl tracking-[0.12em] text-ink">
                      ATELIER MAREN
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-muted">
                      Swipe left or tap close
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={SQUASH_TAP}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close mobile menu"
                    className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline bg-surface text-ink"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </motion.button>
                </div>

                <div className="mt-7 space-y-4">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-clay">
                    Room Collections
                  </p>
                  {NAV_ROOMS.map((room, idx) => (
                    <motion.button
                      key={room.category}
                      type="button"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...SPRING_SNAPPY, delay: 0.04 * idx }}
                      onClick={() => navigateToCatalog(room.category)}
                      className="group flex w-full items-center justify-between gap-4 border-b border-hairline pb-3.5 text-left"
                    >
                      <div className="min-w-0">
                        <span className="block font-serif text-2xl leading-snug text-ink transition-colors group-hover:text-clay">
                          {room.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] uppercase tracking-[0.14em] text-muted">
                          {room.note}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        strokeWidth={1.5}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-hairline pt-5">
                <button
                  type="button"
                  onClick={() => navigateToSection("craftsmanship")}
                  className="flex w-full items-center justify-between text-xs uppercase tracking-[0.18em] text-ink"
                >
                  <span>Material Archive</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <p className="text-xs leading-relaxed text-muted">
                  Complimentary white-glove placement across Mumbai, Delhi NCR,
                  Bengaluru &amp; Hyderabad.
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
