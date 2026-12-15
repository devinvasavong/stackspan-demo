import { formatPrice, products } from "../lib/catalog";
import { FREE_SHIPPING_FROM_CENTS } from "../lib/checkout";

export default function StorePage() {
  return (
    <main>
      <h1>Stackspan Store</h1>
      <p>Free shipping on orders of {formatPrice(FREE_SHIPPING_FROM_CENTS)} or more.</p>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name}: {formatPrice(product.priceCents)}
          </li>
        ))}
      </ul>
    </main>
  );
}
