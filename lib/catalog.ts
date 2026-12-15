export type Product = {
  id: string;
  name: string;
  /** Price in cents, so totals never suffer floating-point rounding. */
  priceCents: number;
};

export const products: Product[] = [
  { id: "mug", name: "Enamel mug", priceCents: 1800 },
  { id: "tote", name: "Canvas tote", priceCents: 2400 },
  { id: "notebook", name: "Dot-grid notebook", priceCents: 1200 },
];

export function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
