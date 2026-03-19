"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const reviews = [
  {
    text: "The Garam Masala transformed my butter chicken. You can taste the difference when spices are freshly ground — there's no going back to store-bought.",
    author: "Priya S.",
    role: "Home Cook",
    rating: 5,
  },
  {
    text: "I've been cooking Indian food for 20 years and these blends rival what I grew up with in Mumbai. The Biryani Blend is exceptional.",
    author: "Raj M.",
    role: "Food Enthusiast",
    rating: 5,
  },
  {
    text: "Bought the Chai Masala as a gift and ended up ordering three more jars for myself. The aroma when you open the jar is absolutely incredible.",
    author: "Sarah K.",
    role: "Tea Lover",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-32 px-6 lg:px-10 overflow-hidden">
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] uppercase text-[var(--amber-500)]">
            Testimonials
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[var(--text-primary)] sm:text-5xl md:text-[4rem]">
            What They Say
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.div
              key={review.author}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease }}
              className="group relative rounded-2xl border border-white/[0.04] bg-[var(--bg-card)] p-8 transition-[border-color,box-shadow] duration-400 hover:border-white/[0.1] hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            >
              {/* Large decorative quote mark */}
              <div className="mb-4 font-[family-name:var(--font-playfair)] text-6xl leading-none text-[var(--amber-500)]/20">
                &ldquo;
              </div>

              {/* Quote */}
              <p className="mb-8 font-[family-name:var(--font-outfit)] text-base leading-[1.8] text-[var(--text-secondary)]">
                {review.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[var(--amber-500)]/20 to-[var(--amber-700)]/10 font-[family-name:var(--font-playfair)] text-lg font-semibold text-[var(--amber-400)]">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <div className="font-[family-name:var(--font-outfit)] text-sm font-semibold text-[var(--text-primary)]">
                    {review.author}
                  </div>
                  <div className="font-[family-name:var(--font-outfit)] text-xs text-[var(--text-muted)]">
                    {review.role}
                  </div>
                </div>
                {/* Stars */}
                <div className="ml-auto flex gap-0.5">
                  {[...Array(review.rating)].map((_, j) => (
                    <svg key={j} width="12" height="12" viewBox="0 0 16 16" fill="var(--amber-400)">
                      <path d="M8 0l2.5 5 5.5.8-4 3.9.9 5.3L8 12.5 3.1 15l.9-5.3-4-3.9L5.5 5z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
