"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Spice } from "@/lib/spices";
import { useCart } from "@/lib/cart-context";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

const spiceImages: Record<string, string> = {
  "tandoori-roast": "/images/spices/tandoori-roast.jpg",
  "garam-masala": "/images/spices/garam-masala.jpg",
  "chai-masala": "/images/spices/chai-masala.jpg",
};

const ease = [0.16, 1, 0.3, 1] as const;

/* ── Composition bar chart ── */
function CompositionChart({ composition, color }: { composition: Spice["composition"]; color: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="space-y-4">
      {composition.map((item, i) => (
        <div key={item.name} className="group">
          <div className="mb-1.5 flex items-baseline justify-between">
            <span className="font-[family-name:var(--font-outfit)] text-sm font-medium text-[var(--text-primary)]">
              {item.name}
            </span>
            <span className="font-[family-name:var(--font-outfit)] text-xs text-[var(--text-muted)]">
              {item.percentage}%
            </span>
          </div>
          <div className="relative h-2 overflow-hidden rounded-full bg-white/[0.04]">
            <div
              className="comp-bar absolute left-0 top-0 h-full rounded-full"
              style={{
                width: inView ? `${item.percentage}%` : "0%",
                background: `linear-gradient(90deg, ${color}, ${color}90)`,
                transitionDelay: `${i * 80}ms`,
              }}
            />
          </div>
          <p className="mt-1 font-[family-name:var(--font-outfit)] text-[11px] text-[var(--text-muted)] opacity-0 transition-opacity group-hover:opacity-100">
            {item.note}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ── Flavor profile bars ── */
function FlavorProfile({ profile, color }: { profile: Spice["flavorProfile"]; color: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const entries = Object.entries(profile) as [string, number][];

  return (
    <div ref={ref} className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
      {entries.map(([key, value], i) => (
        <div key={key}>
          <div className="mb-1.5 flex items-baseline justify-between">
            <span className="font-[family-name:var(--font-outfit)] text-xs font-medium capitalize text-[var(--text-secondary)]">
              {key}
            </span>
            <span className="font-[family-name:var(--font-outfit)] text-[11px] text-[var(--text-muted)]">
              {value}/10
            </span>
          </div>
          <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.04]">
            <div
              className="flavor-bar absolute left-0 top-0 h-full rounded-full"
              style={{
                width: inView ? `${value * 10}%` : "0%",
                background: color,
                transitionDelay: `${i * 100}ms`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Process timeline ── */
function ProcessTimeline({ steps, color }: { steps: Spice["process"]; color: string }) {
  return (
    <div className="relative space-y-10">
      {/* Vertical line */}
      <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />

      {steps.map((step, i) => (
        <motion.div
          key={step.title}
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: i * 0.1, ease }}
          className="relative flex gap-6 pl-2"
        >
          {/* Step circle */}
          <div
            className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border"
            style={{ borderColor: `${color}40`, background: `${color}10` }}
          >
            <span
              className="font-[family-name:var(--font-outfit)] text-xs font-bold"
              style={{ color }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="pb-2">
            <h4 className="mb-1 font-[family-name:var(--font-playfair)] text-lg font-semibold text-[var(--text-primary)]">
              {step.title}
            </h4>
            <p className="font-[family-name:var(--font-outfit)] text-sm leading-relaxed text-[var(--text-muted)]">
              {step.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function SpiceDetailClient({
  spice,
  related,
}: {
  spice: Spice;
  related: Spice[];
}) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addItem(spice, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-20">
        {/* ── Hero section ── */}
        <section className="relative overflow-hidden py-16 sm:py-24">
          <div
            className="absolute top-0 left-1/3 h-[500px] w-[500px] rounded-full blur-[150px] opacity-40"
            style={{
              background: `radial-gradient(circle, ${spice.color}15, transparent)`,
            }}
          />

          <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
            {/* Back link */}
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
                  <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back to Blends
              </Link>
            </motion.div>

            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
              {/* Left — Info */}
              <div>
                <motion.span
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.1, ease }}
                  className="mb-3 inline-block font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] uppercase"
                  style={{ color: spice.color }}
                >
                  {spice.weight} &middot; {spice.origin}
                </motion.span>

                <motion.h1
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease }}
                  className="mb-3 font-[family-name:var(--font-playfair)] text-4xl font-bold leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
                >
                  {spice.name}
                </motion.h1>

                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.35, ease }}
                  className="mb-2 font-[family-name:var(--font-playfair)] text-lg italic text-[var(--text-secondary)]"
                >
                  {spice.tagline}
                </motion.p>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.45, ease }}
                  className="mb-6 font-[family-name:var(--font-playfair)] text-3xl font-bold"
                  style={{ color: spice.color }}
                >
                  {spice.price}
                </motion.div>

                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.55, ease }}
                  className="mb-8 max-w-lg font-[family-name:var(--font-outfit)] text-base leading-relaxed text-[var(--text-secondary)]"
                >
                  {spice.longDescription}
                </motion.p>

                {/* Quantity + Add to Cart */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.65, ease }}
                  className="flex items-center gap-4"
                >
                  {/* Quantity selector */}
                  <div className="flex items-center gap-0 rounded-full border border-white/[0.08] overflow-hidden">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-12 w-12 items-center justify-center text-[var(--text-muted)] transition-colors hover:bg-white/[0.04] hover:text-[var(--amber-400)]"
                      aria-label="Decrease quantity"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    <span className="flex h-12 w-10 items-center justify-center font-[family-name:var(--font-outfit)] text-sm font-medium text-[var(--text-primary)]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="flex h-12 w-12 items-center justify-center text-[var(--text-muted)] transition-colors hover:bg-white/[0.04] hover:text-[var(--amber-400)]"
                      aria-label="Increase quantity"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 3v8M3 7h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <motion.button
                    onClick={handleAddToCart}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="shimmer-btn inline-flex flex-1 items-center justify-center gap-3 rounded-full px-8 py-4 font-[family-name:var(--font-outfit)] text-sm font-semibold uppercase tracking-[0.15em] text-[#0a0908] shadow-lg transition-shadow hover:shadow-xl"
                    style={{
                      background: added
                        ? "linear-gradient(135deg, #4ade80, #22c55e)"
                        : `linear-gradient(135deg, ${spice.color}, ${spice.color}cc)`,
                    }}
                  >
                    {added ? (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                        Added!
                      </>
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <path d="M16 10a4 4 0 01-8 0" />
                        </svg>
                        Add to Cart
                      </>
                    )}
                  </motion.button>
                </motion.div>
              </div>

              {/* Right — Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3, ease }}
                className="relative flex items-center justify-center"
              >
                {spiceImages[spice.slug] ? (
                  <div className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-2xl">
                    <Image
                      src={spiceImages[spice.slug]}
                      alt={spice.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 420px"
                      priority
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]" />
                  </div>
                ) : (
                  <div className="relative h-[350px] w-[350px] sm:h-[400px] sm:w-[400px]">
                    <div
                      className="absolute inset-0 rounded-full border opacity-20"
                      style={{ borderColor: spice.color }}
                    />
                    <div
                      className="absolute inset-8 rounded-full border opacity-15"
                      style={{ borderColor: spice.color }}
                    />
                    <div
                      className="absolute inset-16 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${spice.color}25, ${spice.color}08, transparent)`,
                      }}
                    />
                    <div
                      className="absolute inset-24 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${spice.color}50, ${spice.color}20)`,
                        animation: "hero-glow 4s ease-in-out infinite",
                      }}
                    />
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Pairs With ── */}
        <section className="py-12">
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
              className="flex flex-wrap gap-3"
            >
              <span className="mr-3 self-center font-[family-name:var(--font-outfit)] text-xs tracking-[0.2em] uppercase text-[var(--text-muted)]">
                Pairs with
              </span>
              {spice.pairsWith.map((dish) => (
                <span
                  key={dish}
                  className="rounded-full border border-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-outfit)] text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--amber-500)]/30 hover:text-[var(--amber-400)]"
                >
                  {dish}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="spice-divider" />
        </div>

        {/* ── Composition ── */}
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <div className="grid gap-16 lg:grid-cols-2">
              <div>
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease }}
                >
                  <span className="mb-3 inline-block font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] uppercase text-[var(--amber-500)]">
                    What&apos;s Inside
                  </span>
                  <h2 className="mb-8 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                    Composition
                  </h2>
                </motion.div>
                <CompositionChart
                  composition={spice.composition}
                  color={spice.color}
                />
              </div>

              <div>
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease }}
                >
                  <span className="mb-3 inline-block font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] uppercase text-[var(--amber-500)]">
                    Tasting Notes
                  </span>
                  <h2 className="mb-8 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                    Flavor Profile
                  </h2>
                </motion.div>
                <FlavorProfile
                  profile={spice.flavorProfile}
                  color={spice.color}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="spice-divider" />
        </div>

        {/* ── How It's Made ── */}
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
              className="mb-12"
            >
              <span className="mb-3 inline-block font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] uppercase text-[var(--amber-500)]">
                The Craft
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                How It&apos;s Made
              </h2>
            </motion.div>

            <div className="max-w-xl">
              <ProcessTimeline steps={spice.process} color={spice.color} />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="spice-divider" />
        </div>

        {/* ── Related Blends ── */}
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
              className="mb-10 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--text-primary)]"
            >
              You May Also Like
            </motion.h2>

            <div className="grid gap-5 sm:grid-cols-3">
              {related.map((r, i) => (
                <motion.div
                  key={r.slug}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease }}
                >
                  <Link
                    href={`/blends/${r.slug}`}
                    className="glass-card group block rounded-xl p-6"
                  >
                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-110"
                      style={{
                        background: `radial-gradient(circle, ${r.color}30, ${r.color}10)`,
                      }}
                    >
                      <div
                        className="h-5 w-5 rounded-full"
                        style={{
                          background: `radial-gradient(circle, ${r.color}, ${r.color}70)`,
                        }}
                      />
                    </div>
                    <h3 className="mb-1 font-[family-name:var(--font-playfair)] text-base font-semibold text-[var(--text-primary)]">
                      {r.name}
                    </h3>
                    <p className="mb-3 line-clamp-2 font-[family-name:var(--font-outfit)] text-xs leading-relaxed text-[var(--text-muted)]">
                      {r.description}
                    </p>
                    <span className="font-[family-name:var(--font-outfit)] text-sm font-medium" style={{ color: r.color }}>
                      {r.price}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
