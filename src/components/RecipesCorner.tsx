"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { spices } from "@/lib/spices";

const ease = [0.16, 1, 0.3, 1] as const;

const recipes = [
  {
    name: "Tandoori Cauliflower",
    description:
      "Roasted until golden and charred, tossed in our Tandoori Roast Blend with yogurt marinade.",
    spice: "Tandoori Roast Blend",
    spiceSlug: "tandoori-roast",
    image: "/images/recipes/tandoori-cauliflower.jpg",
  },
  {
    name: "Perfect Masala Chai",
    description:
      "Simmered with whole milk, jaggery, and a teaspoon of our Chai Masala for the ultimate cup.",
    spice: "Chai Masala",
    spiceSlug: "chai-masala",
    image: "/images/recipes/masala-chai.jpg",
  },
  {
    name: "Masala Lamb Chops",
    description:
      "Double-coated in Garam Masala and seared to perfection. Restaurant-quality at home.",
    spice: "Garam Masala",
    spiceSlug: "garam-masala",
    image: "/images/recipes/lamb-chops.jpg",
  },
  {
    name: "Cardamom Rice Kheer",
    description:
      "Slow-cooked rice pudding infused with crushed cardamom pods, saffron, and pistachios.",
    spice: "Cardamom Pods",
    spiceSlug: "cardamom-pods",
    image: "/images/recipes/rice-kheer.jpg",
  },
  {
    name: "Golden Turmeric Latte",
    description:
      "Warm oat milk blended with Turmeric Gold, honey, and a pinch of black pepper.",
    spice: "Turmeric Gold",
    spiceSlug: "turmeric-gold",
    image: "/images/recipes/turmeric-latte.jpg",
  },
];

function RecipeCard({
  recipe,
  featured = false,
  index,
}: {
  recipe: (typeof recipes)[number];
  featured?: boolean;
  index: number;
}) {
  const { addItem } = useCart();

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const spice = spices.find((s) => s.slug === recipe.spiceSlug);
    if (spice) addItem(spice);
  }

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease }}
      className="h-full"
    >
      <Link
        href={`/blends/${recipe.spiceSlug}`}
        className={`group relative block h-full overflow-hidden rounded-2xl ${
          featured ? "min-h-[400px] sm:min-h-[500px]" : "min-h-[240px] sm:min-h-[280px]"
        }`}
      >
        {/* Image */}
        <Image
          src={recipe.image}
          alt={recipe.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"}
        />

        {/* Gradient overlay — always visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Spice tag — top left */}
        <div className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1.5 border border-white/[0.08]">
          <span className="font-[family-name:var(--font-outfit)] text-[10px] font-medium tracking-wide text-[var(--amber-300)]">
            {recipe.spice}
          </span>
        </div>

        {/* Content — bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
          <h3
            className={`mb-1.5 font-[family-name:var(--font-playfair)] font-semibold text-white ${
              featured ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"
            }`}
          >
            {recipe.name}
          </h3>

          {/* Description — slides up on hover */}
          <div className="overflow-hidden">
            <p
              className={`translate-y-full opacity-0 transition-[transform,opacity] duration-500 group-hover:translate-y-0 group-hover:opacity-100 font-[family-name:var(--font-outfit)] leading-relaxed text-white/70 ${
                featured
                  ? "text-sm mb-4 max-w-md"
                  : "text-xs mb-3 line-clamp-2"
              }`}
            >
              {recipe.description}
            </p>
          </div>

          {/* Add to cart — fades in on hover */}
          <button
            onClick={handleAdd}
            className="translate-y-4 opacity-0 transition-[transform,opacity] duration-500 delay-75 group-hover:translate-y-0 group-hover:opacity-100 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-4 py-2 font-[family-name:var(--font-outfit)] text-[11px] font-medium tracking-wide text-white hover:bg-white/25"
          >
            Add {recipe.spice}
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 3v10M3 8h10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Corner accent on featured */}
        {featured && (
          <div className="absolute top-0 right-0 p-5 sm:p-6">
            <div className="flex items-center gap-2 opacity-60">
              <span className="font-[family-name:var(--font-outfit)] text-[10px] font-medium tracking-[0.2em] uppercase text-white">
                Featured
              </span>
              <div className="h-[1px] w-6 bg-white/50" />
            </div>
          </div>
        )}
      </Link>
    </motion.div>
  );
}

export default function RecipesCorner() {
  const [featured, ...rest] = recipes;

  return (
    <section id="recipes" className="relative py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mb-14"
        >
          <span className="mb-3 inline-block font-[family-name:var(--font-outfit)] text-xs tracking-[0.3em] uppercase text-[var(--amber-500)]">
            Get Inspired
          </span>
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
              Recipes Corner
            </h2>
            <Link
              href="/#blends"
              className="hidden items-center gap-2 font-[family-name:var(--font-outfit)] text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--amber-400)] sm:flex"
            >
              View All Blends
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
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {/* Featured — spans 2 cols, 2 rows on lg */}
          <div className="lg:col-span-2 lg:row-span-2">
            <RecipeCard recipe={featured} featured index={0} />
          </div>

          {/* Remaining 4 cards fill the 2x2 right grid */}
          {rest.map((recipe, i) => (
            <div key={recipe.name}>
              <RecipeCard recipe={recipe} index={i + 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
