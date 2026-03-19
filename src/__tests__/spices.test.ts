import {
  spices,
  getSpiceBySlug,
  getFeaturedSpices,
  getRelatedSpices,
  type Spice,
} from "@/lib/spices";

describe("Spice Data Integrity", () => {
  test("has at least 6 spices", () => {
    expect(spices.length).toBeGreaterThanOrEqual(6);
  });

  test("every spice has required fields", () => {
    for (const spice of spices) {
      expect(spice.slug).toBeTruthy();
      expect(spice.name).toBeTruthy();
      expect(spice.tagline).toBeTruthy();
      expect(spice.description).toBeTruthy();
      expect(spice.longDescription).toBeTruthy();
      expect(spice.price).toMatch(/^\$\d+\.\d{2}$/);
      expect(spice.priceNum).toBeGreaterThan(0);
      expect(spice.weight).toBeTruthy();
      expect(spice.origin).toBeTruthy();
      expect(spice.color).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(spice.composition.length).toBeGreaterThan(0);
      expect(spice.process.length).toBeGreaterThan(0);
      expect(spice.pairsWith.length).toBeGreaterThan(0);
    }
  });

  test("all slugs are unique", () => {
    const slugs = spices.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test("composition percentages sum close to 100", () => {
    for (const spice of spices) {
      const total = spice.composition.reduce((s, c) => s + c.percentage, 0);
      expect(total).toBeGreaterThanOrEqual(95);
      expect(total).toBeLessThanOrEqual(105);
    }
  });

  test("flavor profile values are within 0-10 range", () => {
    for (const spice of spices) {
      const values = Object.values(spice.flavorProfile);
      for (const v of values) {
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(10);
      }
    }
  });

  test("price string matches priceNum", () => {
    for (const spice of spices) {
      const expected = `$${spice.priceNum.toFixed(2)}`;
      expect(spice.price).toBe(expected);
    }
  });
});

describe("getSpiceBySlug", () => {
  test("finds existing spice", () => {
    const result = getSpiceBySlug("tandoori-roast");
    expect(result).toBeDefined();
    expect(result!.name).toBe("Tandoori Roast Blend");
  });

  test("returns undefined for non-existent slug", () => {
    expect(getSpiceBySlug("does-not-exist")).toBeUndefined();
  });

  test("finds all spices by their slug", () => {
    for (const spice of spices) {
      const found = getSpiceBySlug(spice.slug);
      expect(found).toBeDefined();
      expect(found!.name).toBe(spice.name);
    }
  });
});

describe("getFeaturedSpices", () => {
  test("returns only featured spices", () => {
    const featured = getFeaturedSpices();
    expect(featured.length).toBeGreaterThan(0);
    for (const spice of featured) {
      expect(spice.featured).toBe(true);
    }
  });

  test("returns exactly 3 featured spices", () => {
    const featured = getFeaturedSpices();
    expect(featured).toHaveLength(3);
  });
});

describe("getRelatedSpices", () => {
  test("excludes current spice", () => {
    const related = getRelatedSpices("tandoori-roast");
    expect(related.every((s) => s.slug !== "tandoori-roast")).toBe(true);
  });

  test("returns correct number of items", () => {
    const related = getRelatedSpices("tandoori-roast", 3);
    expect(related).toHaveLength(3);
  });

  test("respects custom limit", () => {
    const related = getRelatedSpices("tandoori-roast", 2);
    expect(related).toHaveLength(2);
  });

  test("returns items for every spice", () => {
    for (const spice of spices) {
      const related = getRelatedSpices(spice.slug, 3);
      expect(related.length).toBeGreaterThan(0);
      expect(related.every((r) => r.slug !== spice.slug)).toBe(true);
    }
  });
});
