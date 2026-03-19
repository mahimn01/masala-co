"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.16, 1, 0.3, 1] as const;

export default function CallToAction() {
  return (
    <section className="relative py-0 overflow-hidden">
      {/* Full-bleed image background */}
      <div className="relative h-[70vh] min-h-[500px]">
        <Image
          src="/images/story/spice-market.jpg"
          alt="Vibrant Indian spice market"
          fill
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="max-w-3xl text-center"
          >
            <span className="mb-5 inline-block font-[family-name:var(--font-outfit)] text-[11px] tracking-[0.35em] uppercase text-[var(--amber-400)]">
              From Our Kitchen to Yours
            </span>
            <h2 className="mb-6 font-[family-name:var(--font-playfair)] text-4xl font-bold leading-tight text-white sm:text-5xl md:text-[4rem]">
              Ready to Transform
              <br />
              <span className="italic text-gold-gradient">Your Kitchen?</span>
            </h2>
            <p className="mx-auto mb-10 max-w-lg font-[family-name:var(--font-outfit)] text-base leading-relaxed text-white/60">
              Discover the difference that freshly ground, small-batch spice
              blends make. Your dishes will never be the same.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <motion.a
                href="#blends"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="shimmer-btn inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[var(--amber-500)] via-[var(--amber-400)] to-[var(--amber-600)] px-10 py-4 font-[family-name:var(--font-outfit)] text-sm font-semibold uppercase tracking-[0.15em] text-[#0a0908] shadow-[0_6px_40px_rgba(212,160,74,0.35)]"
              >
                Explore the Collection
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.a>
              <a
                href="#explore"
                className="font-[family-name:var(--font-outfit)] text-sm font-medium text-white/50 transition-colors hover:text-white/80"
              >
                Learn Our Story
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
