"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

const ease = [0.16, 1, 0.3, 1] as const;

export default function CartDrawer() {
  const {
    items,
    isOpen,
    toggleCart,
    removeItem,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/70"
            onClick={() => toggleCart(false)}
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease }}
            className="fixed top-0 right-0 z-[70] flex h-full w-full max-w-md flex-col bg-[var(--bg-secondary)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-5">
              <div className="flex items-center gap-3">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--amber-400)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                <h2 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[var(--text-primary)]">
                  Your Cart
                </h2>
                {totalItems > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--amber-500)] font-[family-name:var(--font-outfit)] text-[10px] font-bold text-black">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={() => toggleCart(false)}
                className="p-1.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                aria-label="Close cart"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/[0.03]">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--text-muted)"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                  </div>
                  <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--text-muted)]">
                    Your cart is empty
                  </p>
                  <button
                    onClick={() => toggleCart(false)}
                    className="font-[family-name:var(--font-outfit)] text-sm text-[var(--amber-400)] transition-colors hover:text-[var(--amber-300)]"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.spice.slug}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30, height: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="flex gap-4 rounded-xl border border-white/[0.04] bg-white/[0.02] p-4"
                      >
                        {/* Color swatch */}
                        <div
                          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            background: `linear-gradient(145deg, ${item.spice.color}20, ${item.spice.color}08)`,
                          }}
                        >
                          <div
                            className="h-8 w-8 rounded-md"
                            style={{
                              background: `linear-gradient(135deg, ${item.spice.color}, ${item.spice.color}88)`,
                            }}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="truncate font-[family-name:var(--font-playfair)] text-sm font-semibold text-[var(--text-primary)]">
                            {item.spice.name}
                          </h3>
                          <p className="font-[family-name:var(--font-outfit)] text-xs text-[var(--text-muted)]">
                            {item.spice.weight}
                          </p>

                          <div className="mt-2 flex items-center justify-between">
                            {/* Quantity controls */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.spice.slug,
                                    item.quantity - 1
                                  )
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] text-[var(--text-muted)] transition-colors hover:border-[var(--amber-500)]/30 hover:text-[var(--amber-400)]"
                                aria-label="Decrease quantity"
                              >
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                >
                                  <path
                                    d="M2 6h8"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                  />
                                </svg>
                              </button>
                              <span className="w-6 text-center font-[family-name:var(--font-outfit)] text-sm font-medium text-[var(--text-primary)]">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.spice.slug,
                                    item.quantity + 1
                                  )
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] text-[var(--text-muted)] transition-colors hover:border-[var(--amber-500)]/30 hover:text-[var(--amber-400)]"
                                aria-label="Increase quantity"
                              >
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                >
                                  <path
                                    d="M6 2v8M2 6h8"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                  />
                                </svg>
                              </button>
                            </div>

                            <span
                              className="font-[family-name:var(--font-outfit)] text-sm font-semibold"
                              style={{ color: item.spice.color }}
                            >
                              $
                              {(item.spice.priceNum * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.spice.slug)}
                          className="self-start p-1 text-[var(--text-muted)] transition-colors hover:text-red-400"
                          aria-label={`Remove ${item.spice.name}`}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          >
                            <path d="M18 6L6 18M6 6l12 12" />
                          </svg>
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/[0.06] px-6 py-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-[family-name:var(--font-outfit)] text-sm text-[var(--text-secondary)]">
                    Subtotal
                  </span>
                  <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[var(--amber-400)]">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <p className="mb-4 font-[family-name:var(--font-outfit)] text-[11px] text-[var(--text-muted)]">
                  Payment collected on delivery (cash/UPI)
                </p>
                <Link
                  href="/checkout"
                  onClick={() => toggleCart(false)}
                  className="shimmer-btn flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--amber-500)] via-[var(--amber-400)] to-[var(--amber-600)] py-4 font-[family-name:var(--font-outfit)] text-sm font-semibold uppercase tracking-[0.12em] text-[#0a0908] shadow-[0_4px_24px_rgba(212,160,74,0.3)] transition-shadow hover:shadow-[0_8px_40px_rgba(212,160,74,0.45)]"
                >
                  Proceed to Checkout
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
