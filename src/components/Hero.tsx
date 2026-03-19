"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useCart } from "@/lib/cart-context";
import { getFeaturedSpices } from "@/lib/spices";

const ease = [0.16, 1, 0.3, 1] as const;
const featured = getFeaturedSpices();

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { addItem } = useCart();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imgBrightness = useTransform(scrollYProgress, [0, 1], [0.45, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={heroRef} className="relative h-[100dvh] overflow-hidden">
      {/* ── Full-bleed hero image ── */}
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <Image
          src="/images/hero/spice-spread.jpg"
          alt="Assortment of handcrafted Indian spices on dark slate"
          fill
          priority
          quality={90}
          className="object-cover"
          sizes="100vw"
        />
        {/* Dynamic dark overlay */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, rgba(10,9,8,0.6) 0%, rgba(10,9,8,0.3) 40%, rgba(10,9,8,0.7) 100%)`,
          }}
        />
      </motion.div>

      {/* ── Warm ambient glow ── */}
      <div
        className="absolute top-1/3 left-1/4 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full blur-[150px] pointer-events-none opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(212,160,74,0.3) 0%, transparent 70%)",
        }}
      />

      {/* ── Main content ── */}
      <motion.div
        style={{ opacity: heroOpacity, y: textY }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="mb-6 flex items-center gap-3"
        >
          <div className="h-[1px] w-8 bg-[var(--amber-500)]" />
          <span className="font-[family-name:var(--font-outfit)] text-[11px] font-medium tracking-[0.35em] uppercase text-[var(--amber-400)]">
            Handcrafted Indian Spice Blends
          </span>
          <div className="h-[1px] w-8 bg-[var(--amber-500)]" />
        </motion.div>

        {/* Headline */}
        <div className="mb-6 overflow-hidden">
          {["EXPERIENCE", "THE ESSENCE."].map((line, i) => (
            <div key={line} className="overflow-hidden">
              <motion.h1
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, delay: 0.5 + i * 0.15, ease }}
                className="font-[family-name:var(--font-playfair)] text-[3.5rem] font-bold leading-[0.95] tracking-tight text-white sm:text-[5rem] md:text-[6.5rem] lg:text-[8rem] xl:text-[9rem]"
              >
                {line.includes("ESSENCE") ? (
                  <>
                    THE{" "}
                    <span className="italic text-gold-gradient">ESSENCE</span>
                    <span className="text-[var(--amber-400)]">.</span>
                  </>
                ) : (
                  line
                )}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.1, ease }}
          className="mb-10 max-w-xl font-[family-name:var(--font-outfit)] text-base leading-relaxed text-white/70 sm:text-lg"
        >
          Small-batch masalas, stone-ground fresh from whole spices.
          Delivered from our kitchen to yours.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4, ease }}
          className="flex flex-col items-center gap-4 sm:flex-row"
        >
          <motion.a
            href="#blends"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="shimmer-btn group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[var(--amber-500)] via-[var(--amber-400)] to-[var(--amber-600)] px-10 py-4 font-[family-name:var(--font-outfit)] text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-[#0a0908] shadow-[0_6px_32px_rgba(212,160,74,0.35)]"
          >
            Shop the Collection
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
          <a
            href="#explore"
            className="font-[family-name:var(--font-outfit)] text-[0.8rem] font-medium tracking-[0.12em] uppercase text-white/50 transition-colors hover:text-white/80"
          >
            Our Story
          </a>
        </motion.div>
      </motion.div>

      {/* ── Bottom product strip ── */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="mx-auto max-w-6xl px-6 pb-8 lg:px-10">
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.8, ease }}
            className="grid gap-3 sm:grid-cols-3"
          >
            {featured.map((spice) => (
              <div
                key={spice.slug}
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-black/40 p-3.5 bg-black/50 transition-colors duration-300 hover:border-white/[0.15]"
              >
                <Link
                  href={`/blends/${spice.slug}`}
                  className="flex items-center gap-4 flex-1 min-w-0"
                >
                  {/* Thumbnail */}
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={`/images/spices/${spice.slug}.jpg`}
                      alt={spice.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="56px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-[family-name:var(--font-playfair)] text-sm font-semibold text-white">
                      {spice.name}
                    </h3>
                    <p className="truncate font-[family-name:var(--font-outfit)] text-[11px] text-white/40">
                      {spice.weight} &middot; {spice.price}
                    </p>
                  </div>
                </Link>
                <button
                  onClick={() => addItem(spice)}
                  className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/40 transition-colors duration-200 hover:border-[var(--amber-400)]/40 hover:text-[var(--amber-400)]"
                  aria-label={`Add ${spice.name} to cart`}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-28 left-1/2 z-[5] -translate-x-1/2 hidden flex-col items-center gap-2 lg:flex"
      >
        <div className="scroll-indicator flex flex-col items-center">
          <div className="h-10 w-[1px] bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
