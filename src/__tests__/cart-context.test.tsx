import React from "react";
import { renderHook, act } from "@testing-library/react";
import { CartProvider, useCart } from "@/lib/cart-context";
import { spices } from "@/lib/spices";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>{children}</CartProvider>
);

const tandoori = spices.find((s) => s.slug === "tandoori-roast")!;
const garamMasala = spices.find((s) => s.slug === "garam-masala")!;
const chaiMasala = spices.find((s) => s.slug === "chai-masala")!;

beforeEach(() => {
  localStorage.clear();
});

describe("Cart Context", () => {
  test("starts with empty cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.totalPrice).toBe(0);
  });

  test("adds an item to cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].spice.slug).toBe("tandoori-roast");
    expect(result.current.items[0].quantity).toBe(1);
    expect(result.current.totalItems).toBe(1);
    expect(result.current.totalPrice).toBe(14.99);
  });

  test("adds item with custom quantity", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori, 3);
    });

    expect(result.current.items[0].quantity).toBe(3);
    expect(result.current.totalItems).toBe(3);
    expect(result.current.totalPrice).toBeCloseTo(44.97);
  });

  test("increments quantity when adding existing item", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori);
    });
    act(() => {
      result.current.addItem(tandoori);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
    expect(result.current.totalPrice).toBeCloseTo(29.98);
  });

  test("adds multiple different items", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori);
    });
    act(() => {
      result.current.addItem(garamMasala);
    });
    act(() => {
      result.current.addItem(chaiMasala);
    });

    expect(result.current.items).toHaveLength(3);
    expect(result.current.totalItems).toBe(3);
    expect(result.current.totalPrice).toBeCloseTo(39.97);
  });

  test("removes an item from cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori);
    });
    act(() => {
      result.current.addItem(garamMasala);
    });
    act(() => {
      result.current.removeItem("tandoori-roast");
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].spice.slug).toBe("garam-masala");
  });

  test("updates item quantity", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori);
    });
    act(() => {
      result.current.updateQuantity("tandoori-roast", 5);
    });

    expect(result.current.items[0].quantity).toBe(5);
    expect(result.current.totalItems).toBe(5);
    expect(result.current.totalPrice).toBeCloseTo(74.95);
  });

  test("removes item when quantity updated to 0", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori);
    });
    act(() => {
      result.current.updateQuantity("tandoori-roast", 0);
    });

    expect(result.current.items).toHaveLength(0);
  });

  test("clears entire cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori);
    });
    act(() => {
      result.current.addItem(garamMasala);
    });
    act(() => {
      result.current.addItem(chaiMasala);
    });
    act(() => {
      result.current.clearCart();
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.totalPrice).toBe(0);
  });

  test("toggles cart open/closed", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    expect(result.current.isOpen).toBe(false);

    act(() => {
      result.current.toggleCart();
    });
    expect(result.current.isOpen).toBe(true);

    act(() => {
      result.current.toggleCart();
    });
    expect(result.current.isOpen).toBe(false);
  });

  test("toggles cart to specific state", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.toggleCart(true);
    });
    expect(result.current.isOpen).toBe(true);

    act(() => {
      result.current.toggleCart(true);
    });
    expect(result.current.isOpen).toBe(true); // still true

    act(() => {
      result.current.toggleCart(false);
    });
    expect(result.current.isOpen).toBe(false);
  });

  test("opens cart when adding item", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    expect(result.current.isOpen).toBe(false);

    act(() => {
      result.current.addItem(tandoori);
    });

    expect(result.current.isOpen).toBe(true);
  });

  test("persists cart to localStorage", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori, 2);
    });
    act(() => {
      result.current.addItem(garamMasala);
    });

    const stored = JSON.parse(localStorage.getItem("masala-co-cart")!);
    expect(stored).toHaveLength(2);
    expect(stored[0]).toEqual({ slug: "tandoori-roast", quantity: 2 });
    expect(stored[1]).toEqual({ slug: "garam-masala", quantity: 1 });
  });

  test("throws error when useCart used outside provider", () => {
    // Suppress console.error for this test
    const spy = jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() => {
      renderHook(() => useCart());
    }).toThrow("useCart must be used within a CartProvider");
    spy.mockRestore();
  });
});

describe("Cart Price Calculations", () => {
  test("calculates total price correctly with mixed quantities", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori, 2); // 2 x 14.99 = 29.98
    });
    act(() => {
      result.current.addItem(garamMasala, 3); // 3 x 12.99 = 38.97
    });
    act(() => {
      result.current.addItem(chaiMasala, 1); // 1 x 11.99 = 11.99
    });

    expect(result.current.totalPrice).toBeCloseTo(80.94);
    expect(result.current.totalItems).toBe(6);
  });

  test("recalculates after quantity update", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori, 5);
    });

    expect(result.current.totalPrice).toBeCloseTo(74.95);

    act(() => {
      result.current.updateQuantity("tandoori-roast", 2);
    });

    expect(result.current.totalPrice).toBeCloseTo(29.98);
  });

  test("recalculates after removal", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(tandoori);
    });
    act(() => {
      result.current.addItem(garamMasala);
    });

    expect(result.current.totalPrice).toBeCloseTo(27.98);

    act(() => {
      result.current.removeItem("tandoori-roast");
    });

    expect(result.current.totalPrice).toBeCloseTo(12.99);
  });
});
