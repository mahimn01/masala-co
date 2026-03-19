"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

const ease = [0.16, 1, 0.3, 1] as const;

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
}

const initialForm: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  notes: "",
};

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function validate(): boolean {
    const newErrors: Partial<FormData> = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.pincode.trim()) newErrors.pincode = "Pincode is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || items.length === 0) return;

    setSubmitting(true);

    // Store order details for confirmation page
    const order = {
      id: `MC-${Date.now().toString(36).toUpperCase()}`,
      items: items.map((i) => ({
        name: i.spice.name,
        quantity: i.quantity,
        price: i.spice.priceNum,
        weight: i.spice.weight,
      })),
      total: totalPrice,
      customer: form,
      date: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem("masala-co-last-order", JSON.stringify(order));
    } catch {
      // ignore
    }

    // Simulate brief processing
    setTimeout(() => {
      clearCart();
      router.push("/order-confirmed");
    }, 800);
  }

  if (items.length === 0 && !submitting) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="flex min-h-screen flex-col items-center justify-center px-6 pt-24">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease }}
            className="text-center"
          >
            <div className="mb-6 flex justify-center">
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
            </div>
            <h1 className="mb-3 font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--text-primary)]">
              Your cart is empty
            </h1>
            <p className="mb-6 font-[family-name:var(--font-outfit)] text-sm text-[var(--text-muted)]">
              Add some spices to get started.
            </p>
            <Link
              href="/#blends"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--amber-500)]/30 px-6 py-3 font-[family-name:var(--font-outfit)] text-sm font-medium text-[var(--amber-400)] transition-colors hover:border-[var(--amber-500)]/60 hover:text-[var(--amber-300)]"
            >
              Browse Blends
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24 pb-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          {/* Back */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease }}
          >
            <Link
              href="/#blends"
              className="mb-8 inline-flex items-center gap-2 font-[family-name:var(--font-outfit)] text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--amber-400)]"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 4l-4 4 4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Continue Shopping
            </Link>
          </motion.div>

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease }}
            className="mb-10 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl"
          >
            Checkout
          </motion.h1>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-10 lg:grid-cols-3">
              {/* Left — Form */}
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.1, ease }}
                className="lg:col-span-2"
              >
                {/* Delivery Details */}
                <div className="mb-8">
                  <h2 className="mb-6 font-[family-name:var(--font-playfair)] text-xl font-semibold text-[var(--text-primary)]">
                    Delivery Details
                  </h2>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="First Name"
                      name="firstName"
                      value={form.firstName}
                      error={errors.firstName}
                      onChange={handleChange}
                    />
                    <Field
                      label="Last Name"
                      name="lastName"
                      value={form.lastName}
                      error={errors.lastName}
                      onChange={handleChange}
                    />
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      value={form.email}
                      error={errors.email}
                      onChange={handleChange}
                    />
                    <Field
                      label="Phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      error={errors.phone}
                      onChange={handleChange}
                    />
                    <div className="sm:col-span-2">
                      <Field
                        label="Street Address"
                        name="address"
                        value={form.address}
                        error={errors.address}
                        onChange={handleChange}
                      />
                    </div>
                    <Field
                      label="City"
                      name="city"
                      value={form.city}
                      error={errors.city}
                      onChange={handleChange}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Field
                        label="State"
                        name="state"
                        value={form.state}
                        error={errors.state}
                        onChange={handleChange}
                      />
                      <Field
                        label="Pincode"
                        name="pincode"
                        value={form.pincode}
                        error={errors.pincode}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="mb-8">
                  <h2 className="mb-4 font-[family-name:var(--font-playfair)] text-xl font-semibold text-[var(--text-primary)]">
                    Order Notes
                    <span className="ml-2 font-[family-name:var(--font-outfit)] text-xs font-normal text-[var(--text-muted)]">
                      (optional)
                    </span>
                  </h2>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Any special instructions..."
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 font-[family-name:var(--font-outfit)] text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--amber-500)]/40"
                  />
                </div>

                {/* Payment info */}
                <div className="rounded-xl border border-[var(--amber-500)]/15 bg-[var(--amber-500)]/[0.03] p-6">
                  <div className="flex items-start gap-3">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--amber-400)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 shrink-0"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M12 8v4M12 16h.01" />
                    </svg>
                    <div>
                      <h3 className="mb-1 font-[family-name:var(--font-outfit)] text-sm font-semibold text-[var(--amber-400)]">
                        Cash on Delivery
                      </h3>
                      <p className="font-[family-name:var(--font-outfit)] text-xs leading-relaxed text-[var(--text-secondary)]">
                        No online payment required. Pay with cash or UPI when
                        your order arrives at your doorstep. Our delivery
                        partner will collect the payment.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right — Order Summary */}
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease }}
              >
                <div className="sticky top-28 rounded-2xl border border-white/[0.06] bg-[var(--bg-card)] p-6">
                  <h2 className="mb-6 font-[family-name:var(--font-playfair)] text-xl font-semibold text-[var(--text-primary)]">
                    Order Summary
                  </h2>

                  <div className="mb-6 space-y-4">
                    {items.map((item) => (
                      <div
                        key={item.spice.slug}
                        className="flex items-center gap-3"
                      >
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            background: `linear-gradient(145deg, ${item.spice.color}20, ${item.spice.color}08)`,
                          }}
                        >
                          <div
                            className="h-5 w-5 rounded"
                            style={{
                              background: `linear-gradient(135deg, ${item.spice.color}, ${item.spice.color}88)`,
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="truncate font-[family-name:var(--font-outfit)] text-sm text-[var(--text-primary)]">
                            {item.spice.name}
                          </p>
                          <p className="font-[family-name:var(--font-outfit)] text-xs text-[var(--text-muted)]">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <span className="font-[family-name:var(--font-outfit)] text-sm font-medium text-[var(--text-secondary)]">
                          ${(item.spice.priceNum * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="spice-divider mb-4" />

                  <div className="mb-2 flex justify-between">
                    <span className="font-[family-name:var(--font-outfit)] text-sm text-[var(--text-muted)]">
                      Subtotal
                    </span>
                    <span className="font-[family-name:var(--font-outfit)] text-sm text-[var(--text-secondary)]">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="mb-4 flex justify-between">
                    <span className="font-[family-name:var(--font-outfit)] text-sm text-[var(--text-muted)]">
                      Delivery
                    </span>
                    <span className="font-[family-name:var(--font-outfit)] text-sm text-green-400">
                      Free
                    </span>
                  </div>

                  <div className="spice-divider mb-4" />

                  <div className="mb-6 flex justify-between">
                    <span className="font-[family-name:var(--font-outfit)] text-base font-semibold text-[var(--text-primary)]">
                      Total
                    </span>
                    <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--amber-400)]">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="shimmer-btn flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--amber-500)] via-[var(--amber-400)] to-[var(--amber-600)] py-4 font-[family-name:var(--font-outfit)] text-sm font-semibold uppercase tracking-[0.12em] text-[#0a0908] shadow-[0_4px_24px_rgba(212,160,74,0.3)] transition-shadow duration-300 hover:shadow-[0_8px_40px_rgba(212,160,74,0.45)] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <svg
                          className="h-4 w-4 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="3"
                            className="opacity-25"
                          />
                          <path
                            d="M4 12a8 8 0 018-8"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </svg>
                        Processing...
                      </>
                    ) : (
                      <>
                        Place Order — Pay on Delivery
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
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

/* ── Reusable form field ── */
function Field({
  label,
  name,
  type = "text",
  value,
  error,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-[family-name:var(--font-outfit)] text-xs font-medium text-[var(--text-secondary)]">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full rounded-xl border bg-white/[0.02] px-4 py-3 font-[family-name:var(--font-outfit)] text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--amber-500)]/40 ${
          error ? "border-red-500/50" : "border-white/[0.08]"
        }`}
      />
      {error && (
        <p className="mt-1 font-[family-name:var(--font-outfit)] text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
