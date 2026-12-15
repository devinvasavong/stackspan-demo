-- Orders record their currency, and the newsletter table from before the
-- store existed goes: nothing reads it any more.
ALTER TABLE orders ADD COLUMN IF NOT EXISTS currency TEXT NOT NULL DEFAULT 'USD' CHECK (currency ~ '^[A-Z]{3}$');
DROP TABLE IF EXISTS legacy_newsletter;
