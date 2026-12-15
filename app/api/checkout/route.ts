import { priceCart, type CartLine } from "../../../lib/checkout";

// Prices a cart. A real checkout would also reserve stock and take payment.
export async function POST(request: Request) {
  let lines: CartLine[];
  try {
    const body = await request.json();
    lines = Array.isArray(body?.lines) ? body.lines : [];
  } catch {
    return Response.json({ error: "Body must be JSON." }, { status: 400 });
  }

  const priced = priceCart(lines);
  if (!priced.ok) return Response.json({ error: priced.error }, { status: 422 });
  // Prices are per cart and change with stock: never cache them.
  return Response.json({ ...priced, currency: "USD" }, { headers: { "Cache-Control": "no-store" } });
}
