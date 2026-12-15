-- production_sample: the schema as production runs it today (every migration
-- on main applied), with rows shaped like production's. Stackspan's data migration
-- check loads it, then applies the pull request's migrations on top, so a
-- migration that drops or narrows a column meets existing data, not an empty
-- table.
--
-- Fake, deterministic data only. Never put real customer data here.
-- When a migration lands on main, update this file to match it.

-- Same bookkeeping table as db/migrate.mjs, so migrations already in
-- production aren't applied again.
CREATE TABLE IF NOT EXISTS schema_migrations (
  name TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- From the baseline: a table older than any migration here.
CREATE TABLE IF NOT EXISTS legacy_newsletter (
  email TEXT PRIMARY KEY
);
INSERT INTO legacy_newsletter (email)
SELECT 'subscriber' || n || '@example.com' FROM generate_series(1, 50) AS n
ON CONFLICT DO NOTHING;

-- 001_create_orders.sql, as applied in production.
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_lines (
  order_id BIGINT NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20),
  PRIMARY KEY (order_id, product_id)
);

INSERT INTO schema_migrations (name) VALUES ('001_create_orders.sql') ON CONFLICT DO NOTHING;

-- 500 orders over the last year. Totals include the edges production has:
-- free orders (0), small ones, and a few large ones.
INSERT INTO orders (id, total_cents, created_at)
SELECT n,
       CASE
         WHEN n % 50 = 0 THEN 0
         WHEN n % 97 = 0 THEN 2500000 + n
         ELSE 199 + (n * 7919) % 25000
       END,
       timestamptz '2026-01-01 00:00:00+00' + (n * interval '17 hours 31 minutes')
FROM generate_series(1, 500) AS n
ON CONFLICT DO NOTHING;
SELECT setval('orders_id_seq', (SELECT max(id) FROM orders));

-- One to four lines per order, quantities across the allowed range (1 and 20
-- included). Every tenth order has no lines, as abandoned checkouts do.
INSERT INTO order_lines (order_id, product_id, quantity)
SELECT o.id,
       'sku-' || lpad(((o.id * 31 + l) % 120)::text, 4, '0'),
       CASE WHEN (o.id + l) % 23 = 0 THEN 20 ELSE 1 + (o.id * l) % 5 END
FROM orders AS o
CROSS JOIN generate_series(1, 4) AS l
WHERE o.id % 10 <> 0
  AND l <= 1 + o.id % 4
ON CONFLICT DO NOTHING;
