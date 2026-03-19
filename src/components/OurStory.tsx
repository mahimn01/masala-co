"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.16, 1, 0.3, 1] as const;

const stats = [
  { value: "12+", label: "Unique Blends" },
  { value: "100%", label: "Hand-Ground" },
  { value: "Fresh", label: "Small Batch" },
];

export default function OurStory() {
  return (
    <section id="explore" className="relative py-32 px-6 lg:px-10 overflow-hidden">
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Left — Image */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/story/grinding-spices.jpg"
                alt="Artisan grinding spices in a traditional stone mortar"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/40 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5, ease }}
              className="absolute -bottom-6 -right-4 rounded-2xl border border-white/[0.06] bg-[var(--bg-card)] px-6 py-5 shadow-2xl sm:-right-8"
            >
              <div className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[var(--amber-400)]">
                4th
              </div>
              <div className="font-[family-name:var(--font-outfit)] text-xs tracking-wider uppercase text-[var(--text-muted)]">
                Generation Recipe
              </div>
            </motion.div>

            {/* Corner accent */}
            <div className="absolute -top-3 -left-3 h-16 w-16 border-l-2 border-t-2 border-[var(--amber-500)]/20 rounded-tl-lg" />
          </motion.div>

          {/* Right — Text content */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease }}
          >
            <span className="mb-4 inline-block font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] uppercase text-[var(--amber-500)]">
              Our Story
            </span>
            <h2 className="mb-8 font-[family-name:var(--font-playfair)] text-4xl font-bold leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
              Crafted with
              <br />
              <span className="italic text-gold-gradient">Heritage & Heart</span>
            </h2>
            <div className="space-y-5 font-[family-name:var(--font-outfit)] text-base leading-[1.8] text-[var(--text-secondary)]">
              <p>
                Every blend in our collection carries generations of knowledge —
                recipes refined over decades in kitchens where the aroma of
                freshly ground spices was the heartbeat of the home.
              </p>
              <p>
                We source whole spices at their peak, roast them to unlock
                hidden depths of flavor, and grind them in small batches to
                preserve every volatile oil and aromatic compound that makes
                Indian cuisine unforgettable.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1, ease }}
                >
                  <div className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--amber-400)] sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-outfit)] text-[11px] tracking-[0.15em] uppercase text-[var(--text-muted)]">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
