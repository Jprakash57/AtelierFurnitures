"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  FURNITURE_CATALOG,
  type FinishOption,
  type FurniturePiece,
  type RoomCategory,
} from "@/data/catalog";

export interface CartItem {
  key: string;
  product: FurniturePiece;
  finish: FinishOption;
  quantity: number;
}

export interface ArcToast {
  id: string;
  title: string;
  subtitle: string;
}

export type DrawerMode = "quickview" | "cart" | null;
export type FilterCategory = "All" | RoomCategory;

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  bagPulseKey: number;
  wishlistIds: string[];
  activeCategory: FilterCategory;
  setActiveCategory: (category: FilterCategory) => void;
  hoveredProductId: string | null;
  setHoveredProductId: (id: string | null) => void;
  drawerMode: DrawerMode;
  quickViewProduct: FurniturePiece | null;
  quickViewFinishId: string | null;
  setQuickViewFinishId: (finishId: string) => void;
  openQuickView: (productId: string, finishId?: string) => void;
  openCartDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: FurniturePiece, finish: FinishOption, openDrawerAfter?: boolean) => void;
  updateQuantity: (itemKey: string, delta: number) => void;
  removeFromCart: (itemKey: string) => void;
  toggleWishlist: (productId: string) => void;
  toasts: ArcToast[];
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);
  const [drawerMode, setDrawerMode] = useState<DrawerMode>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<FurniturePiece | null>(null);
  const [quickViewFinishId, setQuickViewFinishId] = useState<string | null>(null);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [toasts, setToasts] = useState<ArcToast[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, subtitle: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, subtitle }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const openQuickView = useCallback((productId: string, finishId?: string) => {
    const found = FURNITURE_CATALOG.find((item) => item.id === productId);
    if (!found) return;
    setQuickViewProduct(found);
    setQuickViewFinishId(finishId ?? found.finishes[0].id);
    setDrawerMode("quickview");
  }, []);

  const openCartDrawer = useCallback(() => {
    setDrawerMode("cart");
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerMode(null);
  }, []);

  const addToCart = useCallback(
    (product: FurniturePiece, finish: FinishOption, openDrawerAfter = false) => {
      const key = `${product.id}__${finish.id}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { key, product, finish, quantity: 1 }];
      });
      setBagPulseKey((k) => k + 1);
      pushToast(`Added ${product.title}`, finish.name);
      if (openDrawerAfter) {
        setDrawerMode("cart");
      }
    },
    [pushToast]
  );

  const updateQuantity = useCallback((itemKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((itemKey: string) => {
    setCart((prev) => prev.filter((item) => item.key !== itemKey));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const piece = FURNITURE_CATALOG.find((p) => p.id === productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (piece) {
          pushToast(
            exists ? "Removed from saved pieces" : "Saved to private shortlist",
            piece.title
          );
        }
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [pushToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.finish.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      bagPulseKey,
      wishlistIds,
      activeCategory,
      setActiveCategory,
      hoveredProductId,
      setHoveredProductId,
      drawerMode,
      quickViewProduct,
      quickViewFinishId,
      setQuickViewFinishId,
      openQuickView,
      openCartDrawer,
      closeDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      toggleWishlist,
      toasts,
      dismissToast,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      bagPulseKey,
      wishlistIds,
      activeCategory,
      hoveredProductId,
      drawerMode,
      quickViewProduct,
      quickViewFinishId,
      openQuickView,
      openCartDrawer,
      closeDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      toggleWishlist,
      toasts,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
