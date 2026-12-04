"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ARC_FLOAT_VARIANTS } from "@/lib/motion";

export function ToastStack() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-20 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          /* 7. Moving in Arcs: Independent x & y curves produce curved floating motion */
          <motion.div
            key={toast.id}
            layout
            variants={ARC_FLOAT_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="pointer-events-auto flex w-72 items-start gap-3 border border-hairline bg-ink px-4 py-3 text-canvas sm:w-80"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brass text-canvas">
              <Check className="h-3 w-3" strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-canvas">
                {toast.title}
              </p>
              <p className="truncate text-[11px] text-canvas/70">
                {toast.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-canvas/60 transition-colors hover:text-canvas"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
