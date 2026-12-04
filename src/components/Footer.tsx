"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-canvas pb-20 pt-14 sm:pb-12 sm:pt-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-hairline pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl tracking-[0.12em] text-ink">
              ATELIER MAREN
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-muted sm:text-sm">
              Architectural solid-wood furniture crafted to order in India using
              seasoned Burma teak, European white oak, Belgian bouclé, and
              unlacquered brass.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
              Private Showrooms
            </p>
            <ul className="mt-3 space-y-2 text-xs text-ink">
              <li>Kala Ghoda, Mumbai · By Appointment</li>
              <li>Indiranagar 100ft Rd, Bengaluru</li>
              <li>Mehrauli Design District, New Delhi</li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
              Trade &amp; Interior Architects
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              CAD / BIM blocks, custom timber dimensions, and physical finish
              sample boxes available for residential studios.
            </p>
            <a
              href="#catalog"
              className="mt-4 inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-clay hover:text-clay"
            >
              <span>Browse Trade Catalog</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[11px] text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Atelier Maren Bespoke Joinery.</p>
          <p>Kiln-Dried Solid Timber · 15-Year Structural Guarantee</p>
        </div>
      </div>
    </footer>
  );
}
