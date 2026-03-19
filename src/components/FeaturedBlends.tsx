"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { spices } from "@/lib/spices";
import { useCart } from "@/lib/cart-context";

const ease = [0.16, 1, 0.3, 1] as const;

/* Map slugs to images — fallback to a gradient if no image */
const spiceImages: Record<string, string> = {
  "tandoori-roast": "/images/spices/tandoori.jpg",
  "garam-masala": "/images/spices/garam-masala.jpg",
  "chai-masala": "/images/spices/chai-masala.jpg",
};

export default function FeaturedBlends() {
  const { addItem } = useCart();

  return (
    <section id="blends" className="relative py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mb-20 text-center"
        >
          <span className="mb-4 inline-block font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] uppercase text-[var(--amber-500)]">
            Our Collection
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[var(--text-primary)] sm:text-5xl md:text-[4rem]">
            Signature Blends
          </h2>
          <p className="mx-auto mt-5 max-w-lg font-[family-name:var(--font-outfit)] text-base text-[var(--text-muted)]">
            Each blend is stone-ground from whole spices and sealed fresh
            in small batches.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {spices.map((spice, i) => {
            const img = spiceImages[spice.slug];
            return (
              <motion.div
                key={spice.slug}
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: i * 0.08, ease }}
              >
                <div className="group overflow-hidden rounded-2xl border border-white/[0.04] bg-[var(--bg-card)] transition-[border-color,box-shadow] duration-400 hover:border-white/[0.1] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                  {/* Image */}
                  <Link
                    href={`/blends/${spice.slug}`}
                    className="relative block aspect-[4/3] overflow-hidden"
                  >
                    {img ? (
                      <Image
                        src={img}
                        alt={spice.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(145deg, ${spice.color}20, ${spice.color}08)`,
                        }}
                      >
                        <div
                          className="h-24 w-24 rounded-full transition-transform duration-700 group-hover:scale-125"
                          style={{
                            background: `radial-gradient(circle, ${spice.color}50, ${spice.color}15)`,
                          }}
                        />
                      </div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    {/* Price badge */}
                    <div className="absolute top-4 right-4 rounded-full bg-black/70 px-3 py-1.5 border border-white/[0.08]">
                      <span className="font-[family-name:var(--font-outfit)] text-xs font-semibold text-[var(--amber-300)]">
                        {spice.price}
                      </span>
                    </div>
                    {/* View label on hover */}
                    <div className="absolute bottom-4 left-4 translate-y-4 opacity-0 transition-[transform,opacity] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="font-[family-name:var(--font-outfit)] text-xs font-medium tracking-wide text-white">
                        View Details &rarr;
                      </span>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-5">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link href={`/blends/${spice.slug}`}>
                          <h3 className="mb-0.5 font-[family-name:var(--font-playfair)] text-lg font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--amber-400)]">
                            {spice.name}
                          </h3>
                        </Link>
                        <p className="font-[family-name:var(--font-playfair)] text-xs italic text-[var(--text-muted)]">
                          &ldquo;{spice.tagline}&rdquo;
                        </p>
                      </div>
                      <span className="shrink-0 font-[family-name:var(--font-outfit)] text-[10px] tracking-wider uppercase text-[var(--text-muted)]">
                        {spice.weight}
                      </span>
                    </div>
                    <p className="mb-4 line-clamp-2 font-[family-name:var(--font-outfit)] text-sm leading-relaxed text-[var(--text-muted)]">
                      {spice.description}
                    </p>
                    <button
                      onClick={() => addItem(spice)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--amber-500)]/20 py-2.5 font-[family-name:var(--font-outfit)] text-xs font-medium tracking-wide text-[var(--amber-400)] transition-colors duration-200 hover:border-[var(--amber-500)]/50 hover:bg-[var(--amber-500)]/[0.06]"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 01-8 0" />
                      </svg>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
