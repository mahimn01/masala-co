"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Spice } from "./spices";

export interface CartItem {
  spice: Spice;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: "ADD_ITEM"; spice: Spice; quantity?: number }
  | { type: "REMOVE_ITEM"; slug: string }
  | { type: "UPDATE_QUANTITY"; slug: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART"; open?: boolean }
  | { type: "HYDRATE"; items: CartItem[] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(
        (i) => i.spice.slug === action.spice.slug
      );
      if (existing) {
        return {
          ...state,
          isOpen: true,
          items: state.items.map((i) =>
            i.spice.slug === action.spice.slug
              ? { ...i, quantity: i.quantity + (action.quantity ?? 1) }
              : i
          ),
        };
      }
      return {
        ...state,
        isOpen: true,
        items: [
          ...state.items,
          { spice: action.spice, quantity: action.quantity ?? 1 },
        ],
      };
    }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.spice.slug !== action.slug),
      };
    case "UPDATE_QUANTITY": {
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.spice.slug !== action.slug),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.spice.slug === action.slug
            ? { ...i, quantity: action.quantity }
            : i
        ),
      };
    }
    case "CLEAR_CART":
      return { ...state, items: [] };
    case "TOGGLE_CART":
      return {
        ...state,
        isOpen: action.open !== undefined ? action.open : !state.isOpen,
      };
    case "HYDRATE":
      return { ...state, items: action.items };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  addItem: (spice: Spice, quantity?: number) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "masala-co-cart";

function persistCart(items: CartItem[]) {
  try {
    const data = items.map((i) => ({
      slug: i.spice.slug,
      quantity: i.quantity,
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage unavailable
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isOpen: false,
  });

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const stored: { slug: string; quantity: number }[] = JSON.parse(raw);
      // Dynamically import spices to rehydrate full objects
      import("./spices").then(({ spices }) => {
        const items: CartItem[] = [];
        for (const s of stored) {
          const spice = spices.find((sp) => sp.slug === s.slug);
          if (spice) items.push({ spice, quantity: s.quantity });
        }
        dispatch({ type: "HYDRATE", items });
      });
    } catch {
      // corrupted data, ignore
    }
  }, []);

  // Persist on change
  useEffect(() => {
    persistCart(state.items);
  }, [state.items]);

  const addItem = useCallback(
    (spice: Spice, quantity?: number) =>
      dispatch({ type: "ADD_ITEM", spice, quantity }),
    []
  );
  const removeItem = useCallback(
    (slug: string) => dispatch({ type: "REMOVE_ITEM", slug }),
    []
  );
  const updateQuantity = useCallback(
    (slug: string, quantity: number) =>
      dispatch({ type: "UPDATE_QUANTITY", slug, quantity }),
    []
  );
  const clearCart = useCallback(
    () => dispatch({ type: "CLEAR_CART" }),
    []
  );
  const toggleCart = useCallback(
    (open?: boolean) => dispatch({ type: "TOGGLE_CART", open }),
    []
  );

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce(
    (sum, i) => sum + i.spice.priceNum * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        isOpen: state.isOpen,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        toggleCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
