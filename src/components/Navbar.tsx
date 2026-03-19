"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

const ease = [0.16, 1, 0.3, 1] as const;

const navLinks = [
  { label: "Explore", href: "/#explore" },
  { label: "Our Blends", href: "/#blends" },
  { label: "Recipes", href: "/#recipes" },
];

/* Individual nav item entrance */
const navItem = {
  hidden: { opacity: 0, y: -8, filter: "blur(4px)" },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, delay, ease },
  }),
};

/* Logo entrance — scale from center */
const logoVariant = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, delay: 0.05, ease },
  },
};

/* Cart icon — pop in */
const cartVariant = {
  hidden: { opacity: 0, scale: 0.5, rotate: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.5, delay: 0.55, ease },
  },
};

/* Underline sweep — draws from center outward */
const lineVariant = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, delay: 0.7, ease },
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled
            ? "bg-[#0a0908]/90 border-b border-white/[0.04] shadow-[0_2px_20px_rgba(0,0,0,0.3)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="relative mx-auto max-w-7xl px-6 py-4 lg:px-10">
          {/* Left nav */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden items-center gap-8 md:flex lg:left-10">
            <motion.div
              variants={navItem}
              initial="hidden"
              animate="visible"
              custom={0.25}
            >
              <Link
                href={navLinks[0].href}
                className="font-[family-name:var(--font-outfit)] text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--amber-400)]"
              >
                {navLinks[0].label}
              </Link>
            </motion.div>
          </div>

          {/* Mobile hamburger */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 md:hidden">
            <motion.button
              variants={navItem}
              initial="hidden"
              animate="visible"
              custom={0.2}
              onClick={() => setMobileOpen(true)}
              className="p-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--amber-400)]"
              aria-label="Open menu"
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
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </motion.button>
          </div>

          {/* Logo — truly centered */}
          <div className="flex justify-center">
          <motion.div
            variants={logoVariant}
            initial="hidden"
            animate="visible"
          >
            <Link href="/" className="group flex items-center gap-2.5">
              <svg
                width="26"
                height="26"
                viewBox="0 0 32 32"
                fill="none"
                className="text-[var(--amber-400)] transition-transform duration-500 group-hover:rotate-12"
              >
                <path
                  d="M6 18C6 18 7 26 16 26C25 26 26 18 26 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M4 18H28"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M20 14L24 4"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="16" cy="18" r="1" fill="currentColor" />
              </svg>
              <span className="font-[family-name:var(--font-playfair)] text-lg tracking-wide text-[var(--text-primary)]">
                Masala Co
              </span>
            </Link>
          </motion.div>
          </div>

          {/* Right nav */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-6 lg:right-10">
            <div className="hidden items-center gap-8 md:flex">
              {navLinks.slice(1).map((link, i) => (
                <motion.div
                  key={link.label}
                  variants={navItem}
                  initial="hidden"
                  animate="visible"
                  custom={0.35 + i * 0.08}
                >
                  <Link
                    href={link.href}
                    className="font-[family-name:var(--font-outfit)] text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--amber-400)]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Cart */}
            <motion.button
              variants={cartVariant}
              initial="hidden"
              animate="visible"
              onClick={() => toggleCart()}
              className="relative p-1.5 text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--amber-400)]"
              aria-label="Cart"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <AnimatePresence mode="wait">
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--amber-500)] text-[8px] font-bold text-black"
                >
                  {totalItems}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Golden underline sweep — draws from center */}
          <motion.div
            variants={lineVariant}
            initial="hidden"
            animate="visible"
            className="absolute bottom-0 left-[10%] right-[10%] h-[1px] origin-center bg-gradient-to-r from-transparent via-[var(--amber-500)]/25 to-transparent"
          />
        </nav>
      </header>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[55] bg-black/80 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease }}
              className="fixed top-0 left-0 z-[56] flex h-full w-72 flex-col bg-[var(--bg-secondary)] shadow-2xl md:hidden"
            >
              {/* Close */}
              <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-5">
                <span className="font-[family-name:var(--font-playfair)] text-lg text-[var(--text-primary)]">
                  Menu
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                  aria-label="Close menu"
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

              {/* Links */}
              <nav className="flex flex-col gap-1 px-4 py-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.1 + i * 0.06,
                      ease,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-4 py-3 font-[family-name:var(--font-outfit)] text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-white/[0.03] hover:text-[var(--amber-400)]"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom CTA */}
              <div className="mt-auto border-t border-white/[0.06] px-6 py-6">
                <Link
                  href="/#blends"
                  onClick={() => setMobileOpen(false)}
                  className="shimmer-btn flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--amber-500)] to-[var(--amber-600)] py-3 font-[family-name:var(--font-outfit)] text-xs font-semibold uppercase tracking-[0.15em] text-[#0a0908]"
                >
                  Shop Blends
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
