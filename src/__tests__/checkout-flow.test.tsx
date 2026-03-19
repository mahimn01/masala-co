import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartProvider, useCart } from "@/lib/cart-context";
import { spices } from "@/lib/spices";

// Mock useRouter
const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    back: jest.fn(),
    prefetch: jest.fn(),
  }),
  usePathname: () => "/checkout",
  useSearchParams: () => new URLSearchParams(),
}));

// Checkout form test component (simulates checkout page logic)
function CheckoutForm() {
  const { items, totalPrice, clearCart, addItem } = useCart();
  const [form, setForm] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitted, setSubmitted] = React.useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  }

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.firstName.trim()) newErrors.firstName = "Required";
    if (!form.lastName.trim()) newErrors.lastName = "Required";
    if (!form.email.trim()) newErrors.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email";
    if (!form.phone.trim()) newErrors.phone = "Required";
    if (!form.address.trim()) newErrors.address = "Required";
    if (!form.city.trim()) newErrors.city = "Required";
    if (!form.state.trim()) newErrors.state = "Required";
    if (!form.pincode.trim()) newErrors.pincode = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || items.length === 0) return;

    const order = {
      id: "MC-TEST123",
      items: items.map((i) => ({
        name: i.spice.name,
        quantity: i.quantity,
        price: i.spice.priceNum,
      })),
      total: totalPrice,
    };
    sessionStorage.setItem("masala-co-last-order", JSON.stringify(order));
    clearCart();
    setSubmitted(true);
    mockPush("/order-confirmed");
  }

  return (
    <div>
      <div data-testid="item-count">{items.length}</div>
      <div data-testid="total">{totalPrice.toFixed(2)}</div>
      <div data-testid="submitted">{submitted ? "yes" : "no"}</div>

      <button
        onClick={() => addItem(spices[0])}
        data-testid="seed-cart"
      >
        Seed Cart
      </button>

      <form onSubmit={handleSubmit} data-testid="checkout-form">
        <input name="firstName" value={form.firstName} onChange={handleChange} data-testid="input-firstName" />
        {errors.firstName && <span data-testid="error-firstName">{errors.firstName}</span>}

        <input name="lastName" value={form.lastName} onChange={handleChange} data-testid="input-lastName" />
        {errors.lastName && <span data-testid="error-lastName">{errors.lastName}</span>}

        <input name="email" value={form.email} onChange={handleChange} data-testid="input-email" />
        {errors.email && <span data-testid="error-email">{errors.email}</span>}

        <input name="phone" value={form.phone} onChange={handleChange} data-testid="input-phone" />
        {errors.phone && <span data-testid="error-phone">{errors.phone}</span>}

        <input name="address" value={form.address} onChange={handleChange} data-testid="input-address" />
        {errors.address && <span data-testid="error-address">{errors.address}</span>}

        <input name="city" value={form.city} onChange={handleChange} data-testid="input-city" />
        {errors.city && <span data-testid="error-city">{errors.city}</span>}

        <input name="state" value={form.state} onChange={handleChange} data-testid="input-state" />
        {errors.state && <span data-testid="error-state">{errors.state}</span>}

        <input name="pincode" value={form.pincode} onChange={handleChange} data-testid="input-pincode" />
        {errors.pincode && <span data-testid="error-pincode">{errors.pincode}</span>}

        <button type="submit" data-testid="submit-order">
          Place Order
        </button>
      </form>
    </div>
  );
}

function renderCheckout() {
  return render(
    <CartProvider>
      <CheckoutForm />
    </CartProvider>
  );
}

describe("Checkout Form Validation", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    mockPush.mockClear();
  });

  test("shows validation errors for empty form", async () => {
    const user = userEvent.setup();
    renderCheckout();

    // Seed cart first
    await user.click(screen.getByTestId("seed-cart"));

    // Try to submit empty form
    await user.click(screen.getByTestId("submit-order"));

    expect(screen.getByTestId("error-firstName")).toHaveTextContent("Required");
    expect(screen.getByTestId("error-lastName")).toHaveTextContent("Required");
    expect(screen.getByTestId("error-email")).toHaveTextContent("Required");
    expect(screen.getByTestId("error-phone")).toHaveTextContent("Required");
    expect(screen.getByTestId("error-address")).toHaveTextContent("Required");
    expect(screen.getByTestId("error-city")).toHaveTextContent("Required");
    expect(screen.getByTestId("error-state")).toHaveTextContent("Required");
    expect(screen.getByTestId("error-pincode")).toHaveTextContent("Required");
  });

  test("validates email format", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByTestId("seed-cart"));
    await user.type(screen.getByTestId("input-email"), "notanemail");
    await user.click(screen.getByTestId("submit-order"));

    expect(screen.getByTestId("error-email")).toHaveTextContent("Invalid email");
  });

  test("clears error when field is filled", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByTestId("seed-cart"));
    await user.click(screen.getByTestId("submit-order"));

    expect(screen.getByTestId("error-firstName")).toBeInTheDocument();

    await user.type(screen.getByTestId("input-firstName"), "John");

    expect(screen.queryByTestId("error-firstName")).toBeNull();
  });

  test("does not submit with empty cart", async () => {
    const user = userEvent.setup();
    renderCheckout();

    // Fill all fields but don't add items
    await user.type(screen.getByTestId("input-firstName"), "John");
    await user.type(screen.getByTestId("input-lastName"), "Doe");
    await user.type(screen.getByTestId("input-email"), "john@example.com");
    await user.type(screen.getByTestId("input-phone"), "1234567890");
    await user.type(screen.getByTestId("input-address"), "123 Main St");
    await user.type(screen.getByTestId("input-city"), "Mumbai");
    await user.type(screen.getByTestId("input-state"), "Maharashtra");
    await user.type(screen.getByTestId("input-pincode"), "400001");

    await user.click(screen.getByTestId("submit-order"));

    expect(mockPush).not.toHaveBeenCalled();
    expect(screen.getByTestId("submitted")).toHaveTextContent("no");
  });
});

describe("Checkout Submission", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    mockPush.mockClear();
  });

  test("successfully submits order with valid data", async () => {
    const user = userEvent.setup();
    renderCheckout();

    // Add item to cart
    await user.click(screen.getByTestId("seed-cart"));
    expect(screen.getByTestId("item-count")).toHaveTextContent("1");

    // Fill form
    await user.type(screen.getByTestId("input-firstName"), "John");
    await user.type(screen.getByTestId("input-lastName"), "Doe");
    await user.type(screen.getByTestId("input-email"), "john@example.com");
    await user.type(screen.getByTestId("input-phone"), "1234567890");
    await user.type(screen.getByTestId("input-address"), "123 Main St");
    await user.type(screen.getByTestId("input-city"), "Mumbai");
    await user.type(screen.getByTestId("input-state"), "Maharashtra");
    await user.type(screen.getByTestId("input-pincode"), "400001");

    // Submit
    await user.click(screen.getByTestId("submit-order"));

    // Verify navigation
    expect(mockPush).toHaveBeenCalledWith("/order-confirmed");

    // Verify cart was cleared
    expect(screen.getByTestId("item-count")).toHaveTextContent("0");
    expect(screen.getByTestId("total")).toHaveTextContent("0.00");

    // Verify order stored in sessionStorage
    const order = JSON.parse(sessionStorage.getItem("masala-co-last-order")!);
    expect(order.id).toBe("MC-TEST123");
    expect(order.items).toHaveLength(1);
    expect(order.items[0].name).toBe("Tandoori Roast Blend");
  });
});
