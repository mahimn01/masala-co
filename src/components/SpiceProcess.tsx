"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    num: "01",
    title: "Source",
    description:
      "Whole spices hand-selected from trusted farms at the peak of their harvest season.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 28C16 28 4 20 4 12C4 8 7 4 12 4C14 4 15.5 5 16 6C16.5 5 18 4 20 4C25 4 28 8 28 12C28 20 16 28 16 28Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16 6V16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 12L20 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Roast",
    description:
      "Slow-roasted in small batches to awaken hidden depths of aroma and flavor.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="20" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 8C12 8 13 12 16 12C19 12 20 8 20 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 5C14 5 15 9 16 9C17 9 18 5 18 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Blend",
    description:
      "Stone-ground and blended by hand using time-honored family recipes.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 20C8 20 9 28 16 28C23 28 24 20 24 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 20H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M20 16L24 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Deliver",
    description:
      "Sealed fresh and shipped to your door, preserving every note of flavor.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="10" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 14H26L28 18V24H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="26" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="26" r="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function SpiceProcess() {
  return (
    <section className="relative py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mb-20 text-center"
        >
          <span className="mb-4 inline-block font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] uppercase text-[var(--amber-500)]">
            The Process
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--text-primary)]">
            From Farm to Kitchen
          </h2>
          <div className="spice-divider mx-auto mt-8 max-w-xs" />
        </motion.div>

        <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line (desktop) */}
          <div className="absolute top-16 left-[12.5%] right-[12.5%] hidden h-[1px] bg-gradient-to-r from-transparent via-[var(--amber-700)]/30 to-transparent lg:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease }}
              className="group relative flex flex-col items-center text-center"
            >
              {/* Icon circle */}
              <div className="relative mb-6 flex h-32 w-32 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-[var(--amber-700)]/20 transition-[border-color,box-shadow] duration-500 group-hover:border-[var(--amber-500)]/40 group-hover:shadow-[0_0_30px_rgba(212,160,74,0.1)]" />
                <div className="absolute inset-3 rounded-full bg-[var(--bg-elevated)] transition-colors duration-500 group-hover:bg-[var(--bg-card)]" />
                <div className="relative text-[var(--amber-400)] transition-transform duration-500 group-hover:scale-110">
                  {step.icon}
                </div>
              </div>

              {/* Step number */}
              <span className="mb-2 font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] text-[var(--amber-700)]">
                {step.num}
              </span>

              <h3 className="mb-3 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[var(--text-primary)]">
                {step.title}
              </h3>
              <p className="max-w-[220px] font-[family-name:var(--font-outfit)] text-sm leading-relaxed text-[var(--text-muted)]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
