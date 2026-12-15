import { describe, expect, it } from "vitest";
import { FREE_SHIPPING_FROM_CENTS, SHIPPING_CENTS, priceCart } from "../../lib/checkout";

describe("priceCart", () => {
  it("adds shipping below the free-shipping threshold", () => {
    const result = priceCart([{ productId: "mug", quantity: 1 }]);
    expect(result).toEqual({ ok: true, subtotalCents: 1800, shippingCents: SHIPPING_CENTS, totalCents: 1800 + SHIPPING_CENTS });
  });

  it("ships free at the threshold", () => {
    const result = priceCart([{ productId: "tote", quantity: 3 }]);
    expect(result.ok && result.subtotalCents >= FREE_SHIPPING_FROM_CENTS && result.shippingCents).toBe(0);
  });

  it("rejects unknown products, bad quantities and empty carts", () => {
    expect(priceCart([]).ok).toBe(false);
    expect(priceCart([{ productId: "nope", quantity: 1 }]).ok).toBe(false);
    expect(priceCart([{ productId: "mug", quantity: 0 }]).ok).toBe(false);
    expect(priceCart([{ productId: "mug", quantity: 1.5 }]).ok).toBe(false);
  });
});
