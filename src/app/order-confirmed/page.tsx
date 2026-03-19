"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

const ease = [0.16, 1, 0.3, 1] as const;

interface OrderData {
  id: string;
  items: { name: string; quantity: number; price: number; weight: string }[];
  total: number;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  date: string;
}

export default function OrderConfirmedPage() {
  const [order, setOrder] = useState<OrderData | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("masala-co-last-order");
      if (raw) {
        setOrder(JSON.parse(raw));
        sessionStorage.removeItem("masala-co-last-order");
      }
    } catch {
      // ignore
    }
  }, []);

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="flex min-h-screen items-center justify-center px-6 pt-24 pb-16">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease }}
          className="w-full max-w-lg text-center"
        >
          {/* Success animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[var(--amber-500)]/20 to-[var(--amber-600)]/10"
          >
            <motion.svg
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--amber-400)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <motion.path
                d="M20 6L9 17l-5-5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              />
            </motion.svg>
          </motion.div>

          <h1 className="mb-3 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Order Confirmed!
          </h1>

          {order && (
            <p className="mb-2 font-[family-name:var(--font-outfit)] text-sm text-[var(--amber-400)]">
              Order #{order.id}
            </p>
          )}

          <p className="mb-8 font-[family-name:var(--font-outfit)] text-base leading-relaxed text-[var(--text-secondary)]">
            Thank you for your order! Your handcrafted spices are being prepared
            with care. Payment will be collected on delivery.
          </p>

          {/* Order details */}
          {order && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease }}
              className="mb-8 rounded-2xl border border-white/[0.06] bg-[var(--bg-card)] p-6 text-left"
            >
              <h3 className="mb-4 font-[family-name:var(--font-playfair)] text-base font-semibold text-[var(--text-primary)]">
                Order Details
              </h3>

              <div className="mb-4 space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex justify-between font-[family-name:var(--font-outfit)] text-sm"
                  >
                    <span className="text-[var(--text-secondary)]">
                      {item.name}{" "}
                      <span className="text-[var(--text-muted)]">
                        x{item.quantity}
                      </span>
                    </span>
                    <span className="text-[var(--text-primary)]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="spice-divider mb-4" />

              <div className="flex justify-between font-[family-name:var(--font-outfit)]">
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  Total (Pay on Delivery)
                </span>
                <span className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[var(--amber-400)]">
                  ${order.total.toFixed(2)}
                </span>
              </div>

              <div className="spice-divider my-4" />

              <div className="font-[family-name:var(--font-outfit)] text-sm text-[var(--text-muted)]">
                <p>
                  Delivering to:{" "}
                  <span className="text-[var(--text-secondary)]">
                    {order.customer.firstName} {order.customer.lastName}
                  </span>
                </p>
                <p className="text-[var(--text-secondary)]">
                  {order.customer.address}, {order.customer.city},{" "}
                  {order.customer.state} - {order.customer.pincode}
                </p>
              </div>
            </motion.div>
          )}

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="shimmer-btn inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--amber-500)] via-[var(--amber-400)] to-[var(--amber-600)] px-8 py-3.5 font-[family-name:var(--font-outfit)] text-sm font-semibold uppercase tracking-[0.12em] text-[#0a0908] shadow-[0_4px_24px_rgba(212,160,74,0.3)]"
            >
              Back to Home
            </Link>
            <Link
              href="/#blends"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] px-8 py-3.5 font-[family-name:var(--font-outfit)] text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--amber-500)]/30 hover:text-[var(--amber-400)]"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
