-- Baseline fixture for migration_compatibility: the schema as production had it
-- before any migration in this repository, with a little disposable data.
-- Fake data only. Never put real customer data here.
CREATE TABLE IF NOT EXISTS legacy_newsletter (
  email TEXT PRIMARY KEY
);
INSERT INTO legacy_newsletter (email) VALUES ('test@example.com') ON CONFLICT DO NOTHING;
