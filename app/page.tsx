import { formatPrice, products } from "../lib/catalog";
import { FREE_SHIPPING_FROM_CENTS } from "../lib/checkout";

export default function StorePage() {
  return (
    <main>
      <h1 style={{ fontSize: 32, fontWeight: 600, marginBlockEnd: 4 }}>Stackspan Store</h1>
      <p style={{ color: "#555", marginBlockStart: 0 }}>
        Free shipping on orders of {formatPrice(FREE_SHIPPING_FROM_CENTS)} or more.
      </p>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
        {products.map((product) => (
          <li key={product.id} style={{ padding: "12px 16px", border: "1px solid #e5e5e5", borderRadius: 8 }}>
            {product.name}: {formatPrice(product.priceCents)}
          </li>
        ))}
      </ul>
    </main>
  );
}
