"use client";

import Link from "next/link";

const footerLinks = {
  Shop: [
    { label: "All Blends", href: "/#blends" },
    { label: "Tandoori Roast", href: "/blends/tandoori-roast" },
    { label: "Garam Masala", href: "/blends/garam-masala" },
    { label: "Chai Masala", href: "/blends/chai-masala" },
  ],
  Learn: [
    { label: "Recipes", href: "/#recipes" },
    { label: "Our Story", href: "/#explore" },
    { label: "Spice Guide", href: "#" },
    { label: "Blog", href: "#" },
  ],
  Support: [
    { label: "Contact", href: "#" },
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
    { label: "FAQ", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] bg-[var(--bg-secondary)] px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-5 flex items-center gap-2.5">
              <svg
                width="22"
                height="22"
                viewBox="0 0 32 32"
                fill="none"
                className="text-[var(--amber-400)]"
              >
                <path d="M6 18C6 18 7 26 16 26C25 26 26 18 26 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M4 18H28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M20 14L24 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <span className="font-[family-name:var(--font-playfair)] text-lg text-[var(--text-primary)]">
                Masala Co
              </span>
            </Link>
            <p className="mb-6 max-w-xs font-[family-name:var(--font-outfit)] text-sm leading-relaxed text-[var(--text-muted)]">
              Handcrafted Indian spice blends made with love, heritage, and the
              finest whole spices.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { name: "Facebook", letter: "F" },
                { name: "Twitter", letter: "X" },
                { name: "Instagram", letter: "I" },
                { name: "YouTube", letter: "Y" },
              ].map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.06] font-[family-name:var(--font-outfit)] text-[10px] font-medium text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--amber-500)]/30 hover:text-[var(--amber-400)]"
                >
                  {s.letter}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 font-[family-name:var(--font-outfit)] text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--text-secondary)]">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-[family-name:var(--font-outfit)] text-sm text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--amber-400)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 font-[family-name:var(--font-outfit)] text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--text-secondary)]">
              Stay Spiced
            </h4>
            <p className="mb-4 font-[family-name:var(--font-outfit)] text-sm text-[var(--text-muted)]">
              Sign up for recipes and new blend drops.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex overflow-hidden rounded-full border border-white/[0.08] bg-white/[0.02] transition-colors focus-within:border-[var(--amber-500)]/30"
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-transparent px-4 py-2.5 font-[family-name:var(--font-outfit)] text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
              />
              <button
                type="submit"
                className="px-3 text-[var(--text-muted)] transition-colors hover:text-[var(--amber-400)]"
                aria-label="Subscribe"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        <div className="spice-divider mt-12 mb-8" />

        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="font-[family-name:var(--font-outfit)] text-xs text-[var(--text-muted)]">
            &copy; {new Date().getFullYear()} Masala Co. All rights reserved.
          </p>
          <div className="flex gap-6 font-[family-name:var(--font-outfit)] text-xs text-[var(--text-muted)]">
            <a href="#" className="transition-colors hover:text-[var(--amber-400)]">Privacy</a>
            <a href="#" className="transition-colors hover:text-[var(--amber-400)]">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
