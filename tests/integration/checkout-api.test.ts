import { describe, expect, it } from "vitest";
import { POST } from "../../app/api/checkout/route";

// Exercises the route handler end to end with real Request objects.
function checkout(body: unknown) {
  return POST(
    new Request("http://localhost/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

describe("POST /api/checkout", () => {
  it("prices a valid cart", async () => {
    const response = await checkout({ lines: [{ productId: "notebook", quantity: 2 }] });
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toMatchObject({ ok: true, subtotalCents: 2400, currency: "USD" });
  });

  it("rejects an invalid cart with 422", async () => {
    const response = await checkout({ lines: [{ productId: "mug", quantity: 99 }] });
    expect(response.status).toBe(422);
  });

  it("rejects a body that is not JSON with 400", async () => {
    const response = await checkout("not json");
    expect(response.status).toBe(400);
  });
});
