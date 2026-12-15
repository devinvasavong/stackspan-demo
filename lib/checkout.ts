import { findProduct } from "./catalog";

export type CartLine = { productId: string; quantity: number };

export type PricedCart =
  | { ok: true; subtotalCents: number; shippingCents: number; totalCents: number }
  | { ok: false; error: string };

/** Orders at or above this subtotal ship free. */
export const FREE_SHIPPING_FROM_CENTS = 5000;
export const SHIPPING_CENTS = 600;
export const MAX_QUANTITY = 20;

export function priceCart(lines: CartLine[]): PricedCart {
  if (lines.length === 0) return { ok: false, error: "Cart is empty." };

  let subtotalCents = 0;
  for (const line of lines) {
    const product = findProduct(line.productId);
    if (!product) return { ok: false, error: `Unknown product: ${line.productId}.` };
    if (!Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > MAX_QUANTITY) {
      return { ok: false, error: `Quantity must be 1 to ${MAX_QUANTITY}.` };
    }
    subtotalCents += product.priceCents * line.quantity;
  }

  const shippingCents = subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_CENTS;
  return { ok: true, subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents };
}
