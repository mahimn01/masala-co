import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartProvider, useCart } from "@/lib/cart-context";
import { spices } from "@/lib/spices";

// Helper to render with cart context
function renderWithCart(ui: React.ReactElement) {
  return render(<CartProvider>{ui}</CartProvider>);
}

// Cart display test component
function CartDisplay() {
  const { items, totalItems, totalPrice, addItem, removeItem, updateQuantity, clearCart, toggleCart, isOpen } = useCart();
  return (
    <div>
      <div data-testid="total-items">{totalItems}</div>
      <div data-testid="total-price">{totalPrice.toFixed(2)}</div>
      <div data-testid="cart-open">{isOpen ? "open" : "closed"}</div>
      <div data-testid="item-count">{items.length}</div>

      <button onClick={() => addItem(spices[0])} data-testid="add-tandoori">
        Add Tandoori
      </button>
      <button onClick={() => addItem(spices[1])} data-testid="add-garam">
        Add Garam Masala
      </button>
      <button onClick={() => addItem(spices[0], 3)} data-testid="add-tandoori-3">
        Add 3 Tandoori
      </button>
      <button onClick={() => removeItem("tandoori-roast")} data-testid="remove-tandoori">
        Remove Tandoori
      </button>
      <button onClick={() => updateQuantity("tandoori-roast", 5)} data-testid="update-qty-5">
        Set Qty 5
      </button>
      <button onClick={() => clearCart()} data-testid="clear-cart">
        Clear
      </button>
      <button onClick={() => toggleCart()} data-testid="toggle-cart">
        Toggle Cart
      </button>

      <ul data-testid="cart-items">
        {items.map((item) => (
          <li key={item.spice.slug} data-testid={`item-${item.spice.slug}`}>
            {item.spice.name} x{item.quantity} = ${(item.spice.priceNum * item.quantity).toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}

describe("Cart UI Integration", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renders empty cart state", () => {
    renderWithCart(<CartDisplay />);
    expect(screen.getByTestId("total-items")).toHaveTextContent("0");
    expect(screen.getByTestId("total-price")).toHaveTextContent("0.00");
    expect(screen.getByTestId("item-count")).toHaveTextContent("0");
  });

  test("adds item via button click", async () => {
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori"));

    expect(screen.getByTestId("total-items")).toHaveTextContent("1");
    expect(screen.getByTestId("total-price")).toHaveTextContent("14.99");
    expect(screen.getByTestId("item-tandoori-roast")).toHaveTextContent(
      "Tandoori Roast Blend x1 = $14.99"
    );
  });

  test("adds multiple items", async () => {
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori"));
    await user.click(screen.getByTestId("add-garam"));

    expect(screen.getByTestId("total-items")).toHaveTextContent("2");
    expect(screen.getByTestId("item-count")).toHaveTextContent("2");
  });

  test("increments quantity on duplicate add", async () => {
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori"));
    await user.click(screen.getByTestId("add-tandoori"));

    expect(screen.getByTestId("total-items")).toHaveTextContent("2");
    expect(screen.getByTestId("item-count")).toHaveTextContent("1"); // still 1 unique item
    expect(screen.getByTestId("item-tandoori-roast")).toHaveTextContent(
      "Tandoori Roast Blend x2 = $29.98"
    );
  });

  test("adds item with specific quantity", async () => {
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori-3"));

    expect(screen.getByTestId("total-items")).toHaveTextContent("3");
    expect(screen.getByTestId("item-tandoori-roast")).toHaveTextContent(
      "Tandoori Roast Blend x3 = $44.97"
    );
  });

  test("removes item from cart", async () => {
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori"));
    await user.click(screen.getByTestId("add-garam"));
    await user.click(screen.getByTestId("remove-tandoori"));

    expect(screen.getByTestId("item-count")).toHaveTextContent("1");
    expect(screen.queryByTestId("item-tandoori-roast")).toBeNull();
    expect(screen.getByTestId("item-garam-masala")).toBeInTheDocument();
  });

  test("updates quantity", async () => {
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori"));
    await user.click(screen.getByTestId("update-qty-5"));

    expect(screen.getByTestId("total-items")).toHaveTextContent("5");
    expect(screen.getByTestId("item-tandoori-roast")).toHaveTextContent(
      "Tandoori Roast Blend x5 = $74.95"
    );
  });

  test("clears cart", async () => {
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori"));
    await user.click(screen.getByTestId("add-garam"));
    await user.click(screen.getByTestId("clear-cart"));

    expect(screen.getByTestId("total-items")).toHaveTextContent("0");
    expect(screen.getByTestId("total-price")).toHaveTextContent("0.00");
    expect(screen.getByTestId("item-count")).toHaveTextContent("0");
  });

  test("toggles cart drawer state", async () => {
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    expect(screen.getByTestId("cart-open")).toHaveTextContent("closed");

    await user.click(screen.getByTestId("toggle-cart"));
    expect(screen.getByTestId("cart-open")).toHaveTextContent("open");

    await user.click(screen.getByTestId("toggle-cart"));
    expect(screen.getByTestId("cart-open")).toHaveTextContent("closed");
  });

  test("adding item opens cart", async () => {
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    expect(screen.getByTestId("cart-open")).toHaveTextContent("closed");

    await user.click(screen.getByTestId("add-tandoori"));
    expect(screen.getByTestId("cart-open")).toHaveTextContent("open");
  });
});

describe("Cart Persistence", () => {
  test("saves to localStorage on add", async () => {
    localStorage.clear();
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori"));

    const stored = JSON.parse(localStorage.getItem("masala-co-cart")!);
    expect(stored).toHaveLength(1);
    expect(stored[0].slug).toBe("tandoori-roast");
    expect(stored[0].quantity).toBeGreaterThanOrEqual(1);
  });

  test("persists multiple items to localStorage", async () => {
    localStorage.clear();
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori"));
    await user.click(screen.getByTestId("add-garam"));

    const stored = JSON.parse(localStorage.getItem("masala-co-cart")!);
    expect(stored).toHaveLength(2);
    const slugs = stored.map((s: { slug: string }) => s.slug);
    expect(slugs).toContain("tandoori-roast");
    expect(slugs).toContain("garam-masala");
  });

  test("clears localStorage on clear cart", async () => {
    localStorage.clear();
    const user = userEvent.setup();
    renderWithCart(<CartDisplay />);

    await user.click(screen.getByTestId("add-tandoori"));
    await user.click(screen.getByTestId("clear-cart"));

    const stored = JSON.parse(localStorage.getItem("masala-co-cart")!);
    expect(stored).toEqual([]);
  });
});
